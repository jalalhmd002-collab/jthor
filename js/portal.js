// =========================================================
// REGISTERED STUDENTS & TEACHERS MANAGER + SMART ID GATE
// =========================================================
function normalizeStudentId(raw) {
  if (raw === null || raw === undefined) return '';
  const arabicDigits = '٠١٢٣٤٥٦٧٨٩';
  const easternDigits = '۰۱۲۳۴۵۶۷۸۹';
  return String(raw)
    .trim()
    .replace(/[٠-٩]/g, d => String(arabicDigits.indexOf(d)))
    .replace(/[۰-۹]/g, d => String(easternDigits.indexOf(d)))
    .replace(/\s+/g, '');
}

const UNIFIED_GRADES = [
  'الأول',
  'الثاني',
  'الثالث',
  'الرابع',
  'الخامس',
  'السادس',
  'السابع',
  'الثامن',
  'التاسع',
  'العاشر',
  'الحادي عشر',
  'الثاني عشر'
];

function normalizeGradeText(raw) {
  return String(raw || '')
    .trim()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function canonicalizeGrade(raw) {
  const cleaned = String(raw || '').trim();
  if (!cleaned) return '';
  const stripped = normalizeGradeText(cleaned).replace(/^(الصف|صف)\s+/, '');
  const matched = UNIFIED_GRADES.find(g => normalizeGradeText(g) === stripped);
  if (matched) return matched;
  const num = parseInt(stripped, 10);
  if (num >= 1 && num <= UNIFIED_GRADES.length && String(num) === stripped) {
    return UNIFIED_GRADES[num - 1];
  }
  return cleaned;
}

function setSelectGradeValue(selectEl, rawGrade) {
  if (!selectEl) return;
  const canonical = canonicalizeGrade(rawGrade);
  if (!canonical) {
    selectEl.value = '';
    return;
  }
  const hasOption = Array.from(selectEl.options).some(opt => opt.value === canonical);
  if (!hasOption) {
    const opt = document.createElement('option');
    opt.value = canonical;
    opt.textContent = canonical;
    selectEl.appendChild(opt);
  }
  selectEl.value = canonical;
}

function gradesMatch(studentGrade, attGrade) {
  const sg = normalizeGradeText(studentGrade);
  const ag = normalizeGradeText(attGrade);
  if (!sg || !ag) return false;
  if (sg === ag) return true;
  const stripPrefix = s => s.replace(/^(الصف|صف)\s+/, '');
  return stripPrefix(sg) === stripPrefix(ag);
}

function getTeacherDisplayLabel(tch) {
  if (!tch) return '';
  const name = (tch.name || '').trim();
  const subj = (tch.subject || '').trim();
  if (name && subj) return `${name} - ${subj}`;
  return name || subj;
}

function getTeacherAssignedGradesArray(tch) {
  if (!tch) return [];
  if (Array.isArray(tch.assignedGrades)) return tch.assignedGrades.map(g => String(g).trim()).filter(Boolean);
  return String(tch.assignedGrades || '').split(/[,،]/).map(g => g.trim()).filter(Boolean);
}

function doesAttachmentBelongToTeacher(att, tch) {
  if (!att || !tch) return false;
  if (att.teacherId && normalizeStudentId(att.teacherId) === normalizeStudentId(tch.idNumber)) return true;
  const expectedLabel = normalizeGradeText(getTeacherDisplayLabel(tch));
  const actualLabel = normalizeGradeText(att.teacher || '');
  if (expectedLabel && actualLabel === expectedLabel) return true;
  const tchNameNorm = normalizeGradeText(tch.name || '');
  return !!(tchNameNorm && actualLabel.includes(tchNameNorm));
}

function canCurrentUserModifyAttachment(att) {
  if (isAdminMode) return false;
  if (verifiedTeacher && att) return doesAttachmentBelongToTeacher(att, verifiedTeacher);
  return false;
}

function updateStudentsCountBadge() {
  const tabStu = document.getElementById('tabStudentsCount');
  const tabTch = document.getElementById('tabTeachersCount');
  if (tabStu) tabStu.textContent = registeredStudents.length;
  if (tabTch) tabTch.textContent = registeredTeachers.length;
}

function switchRegistryTab(tab) {
  const stuPanel = document.getElementById('registryStudentsPanel');
  const tchPanel = document.getElementById('registryTeachersPanel');
  const secPanel = document.getElementById('registrySecurityPanel');
  const stuBtn = document.getElementById('registryTabStudentsBtn');
  const tchBtn = document.getElementById('registryTabTeachersBtn');
  const secBtn = document.getElementById('registryTabSecurityBtn');
  const activeCls = 'px-4 py-2 rounded-t-xl text-xs sm:text-sm font-bold bg-white text-editorial border-t border-x border-stone-200 -mb-px transition cursor-pointer';
  const inactiveCls = 'px-4 py-2 rounded-t-xl text-xs sm:text-sm font-bold text-stone-600 hover:text-ink transition cursor-pointer';

  if (stuPanel) stuPanel.classList.add('hidden');
  if (tchPanel) tchPanel.classList.add('hidden');
  if (secPanel) secPanel.classList.add('hidden');
  if (stuBtn) stuBtn.className = inactiveCls;
  if (tchBtn) tchBtn.className = inactiveCls;
  if (secBtn) secBtn.className = `${inactiveCls} inline-flex items-center gap-1.5`;

  if (tab === 'teachers') {
    if (tchPanel) tchPanel.classList.remove('hidden');
    if (tchBtn) tchBtn.className = activeCls;
    renderRegisteredTeachersList();
  } else if (tab === 'security') {
    if (secPanel) secPanel.classList.remove('hidden');
    if (secBtn) secBtn.className = `${activeCls} inline-flex items-center gap-1.5`;
  } else {
    if (stuPanel) stuPanel.classList.remove('hidden');
    if (stuBtn) stuBtn.className = activeCls;
    renderRegisteredStudentsList();
  }
}

function toggleMobileStudentForm(show) {
  const card = document.getElementById('studentFormCard');
  const toggleBtn = document.getElementById('mobileAddStudentToggleBtn');
  if (card) card.classList.toggle('is-expanded', !!show);
  if (toggleBtn) toggleBtn.classList.toggle('is-hidden', !!show);
  if (!show) {
    const origEl = document.getElementById('stuOriginalIdInput');
    if (origEl && origEl.value) {
      origEl.value = '';
      const headingEl = document.getElementById('stuFormHeadingText');
      const btnTextEl = document.getElementById('stuSubmitBtnText');
      const cancelBtnEl = document.getElementById('stuCancelEditBtn');
      if (headingEl) headingEl.textContent = t('manualAddStudentHeading');
      if (btnTextEl) btnTextEl.textContent = t('attAddBtn');
      if (cancelBtnEl) cancelBtnEl.classList.add('hidden');
    }
  } else {
    const idEl = document.getElementById('stuIdInput');
    if (idEl) idEl.focus();
  }
}

function toggleMobileTeacherForm(show) {
  const card = document.getElementById('teacherFormCard');
  const toggleBtn = document.getElementById('mobileAddTeacherToggleBtn');
  if (card) card.classList.toggle('is-expanded', !!show);
  if (toggleBtn) toggleBtn.classList.toggle('is-hidden', !!show);
  if (!show) {
    const origEl = document.getElementById('tchOriginalIdInput');
    if (origEl && origEl.value) {
      origEl.value = '';
      const headingEl = document.getElementById('tchFormHeadingText');
      const btnTextEl = document.getElementById('tchSubmitBtnText');
      const cancelBtnEl = document.getElementById('tchCancelEditBtn');
      if (headingEl) headingEl.textContent = t('manualAddTeacherHeading');
      if (btnTextEl) btnTextEl.textContent = t('attAddBtn');
      if (cancelBtnEl) cancelBtnEl.classList.add('hidden');
    }
  } else {
    const idEl = document.getElementById('tchIdInput');
    if (idEl) idEl.focus();
  }
}

function openStudentsModal() {
  if (!isAdminMode) return;
  cancelStudentEdit();
  cancelTeacherEdit();
  updateStudentsCountBadge();
  renderRegisteredStudentsList();
  renderRegisteredTeachersList();
  document.getElementById('studentsManagerModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeStudentsModal() {
  cancelStudentEdit();
  cancelTeacherEdit();
  document.getElementById('studentsManagerModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function editRegisteredStudent(docId) {
  if (!isAdminMode) return;
  const stu = registeredStudents.find(
    s => (s.id || s.idNumber) === docId || normalizeStudentId(s.idNumber) === normalizeStudentId(docId)
  );
  if (!stu) return;

  document.getElementById('stuOriginalIdInput').value = stu.id || stu.idNumber || '';
  document.getElementById('stuIdInput').value = stu.idNumber || '';
  document.getElementById('stuNameInput').value = stu.name || '';
  setSelectGradeValue(document.getElementById('stuGradeInput'), stu.grade || '');

  document.getElementById('stuFormHeadingText').textContent = t('editStudentHeading');
  document.getElementById('stuSubmitBtnText').textContent = t('attSaveBtn');
  document.getElementById('stuCancelEditBtn').classList.remove('hidden');
  toggleMobileStudentForm(true);
  document.getElementById('stuNameInput').focus();
}

function cancelStudentEdit() {
  const origEl = document.getElementById('stuOriginalIdInput');
  if (origEl) origEl.value = '';
  const idEl = document.getElementById('stuIdInput');
  const nameEl = document.getElementById('stuNameInput');
  const gradeEl = document.getElementById('stuGradeInput');
  if (idEl) idEl.value = '';
  if (nameEl) nameEl.value = '';
  if (gradeEl) gradeEl.value = '';

  const headingEl = document.getElementById('stuFormHeadingText');
  const btnTextEl = document.getElementById('stuSubmitBtnText');
  const cancelBtnEl = document.getElementById('stuCancelEditBtn');
  if (headingEl) headingEl.textContent = t('manualAddStudentHeading');
  if (btnTextEl) btnTextEl.textContent = t('attAddBtn');
  if (cancelBtnEl) cancelBtnEl.classList.add('hidden');
  toggleMobileStudentForm(false);
}

function editRegisteredTeacher(docId) {
  if (!isAdminMode) return;
  const tch = registeredTeachers.find(
    t => (t.id || t.idNumber) === docId || normalizeStudentId(t.idNumber) === normalizeStudentId(docId)
  );
  if (!tch) return;

  document.getElementById('tchOriginalIdInput').value = tch.id || tch.idNumber || '';
  document.getElementById('tchIdInput').value = tch.idNumber || '';
  document.getElementById('tchNameInput').value = tch.name || '';
  document.getElementById('tchSubjectInput').value = tch.subject || '';
  const assignedNorms = new Set(getTeacherAssignedGradesArray(tch).map(g => normalizeGradeText(canonicalizeGrade(g))));
  document.querySelectorAll('#tchGradesCheckboxes input[name="tchGradeOption"]').forEach(cb => {
    cb.checked = assignedNorms.has(normalizeGradeText(cb.value));
  });

  document.getElementById('tchFormHeadingText').textContent = t('editTeacherHeading');
  document.getElementById('tchSubmitBtnText').textContent = t('attSaveBtn');
  document.getElementById('tchCancelEditBtn').classList.remove('hidden');
  toggleMobileTeacherForm(true);
  document.getElementById('tchNameInput').focus();
}

function cancelTeacherEdit() {
  const origEl = document.getElementById('tchOriginalIdInput');
  if (origEl) origEl.value = '';
  const idEl = document.getElementById('tchIdInput');
  const nameEl = document.getElementById('tchNameInput');
  const subjEl = document.getElementById('tchSubjectInput');
  if (idEl) idEl.value = '';
  if (nameEl) nameEl.value = '';
  if (subjEl) subjEl.value = '';
  document.querySelectorAll('#tchGradesCheckboxes input[name="tchGradeOption"]').forEach(cb => {
    cb.checked = false;
  });

  const headingEl = document.getElementById('tchFormHeadingText');
  const btnTextEl = document.getElementById('tchSubmitBtnText');
  const cancelBtnEl = document.getElementById('tchCancelEditBtn');
  if (headingEl) headingEl.textContent = t('manualAddTeacherHeading');
  if (btnTextEl) btnTextEl.textContent = t('attAddBtn');
  if (cancelBtnEl) cancelBtnEl.classList.add('hidden');
  toggleMobileTeacherForm(false);
}



function renderRegisteredStudentsList() {
  const listEl = document.getElementById('registeredStudentsList');
  const totalBadge = document.getElementById('studentsTotalBadge');
  const searchInput = document.getElementById('studentsSearchInput');
  if (!listEl) return;

  const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
  let filtered = [...registeredStudents];
  if (q) {
    filtered = filtered.filter(s =>
      String(s.idNumber || '').toLowerCase().includes(q) ||
      String(s.name || '').toLowerCase().includes(q) ||
      String(s.grade || '').toLowerCase().includes(q)
    );
  }

  if (totalBadge) {
    totalBadge.textContent = currentLang === 'en'
      ? `${filtered.length} ${filtered.length === 1 ? 'student' : 'students'}`
      : `${filtered.length} ${filtered.length === 1 ? 'طالب' : 'طلاب'}`;
  }

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="text-center text-xs sm:text-sm text-stone-400 py-8">${currentLang === 'en' ? 'No registered students found.' : 'لا يوجد طلاب مسجلون حالياً.'}</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(stu => {
    const docId = stu.id || stu.idNumber;
    return `
      <div class="bg-paper border border-stone-200 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3">
        <div class="min-w-0 flex-1 flex flex-wrap items-center gap-2">
          <span dir="ltr" class="bg-ink text-white font-mono text-xs font-bold px-2.5 py-0.5 rounded-md shrink-0">${escapeHtml(stu.idNumber)}</span>
          <span class="text-xs sm:text-sm font-bold text-ink truncate">${escapeHtml(stu.name)}</span>
          <span class="bg-editorial/10 text-editorial text-[11px] font-bold px-2 py-0.5 rounded-md shrink-0">${escapeHtml(stu.grade)}</span>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button type="button" onclick="editRegisteredStudent('${escapeHtml(docId)}')" class="text-stone-500 hover:text-editorial p-1.5 rounded-lg hover:bg-stone-200/70 transition cursor-pointer" title="تعديل الطالب" aria-label="تعديل الطالب">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>
          </button>
          <button type="button" onclick="deleteRegisteredStudent('${escapeHtml(docId)}')" class="text-stone-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition cursor-pointer" title="حذف الطالب" aria-label="حذف الطالب">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function renderRegisteredTeachersList() {
  const listEl = document.getElementById('registeredTeachersList');
  const totalBadge = document.getElementById('teachersTotalBadge');
  const searchInput = document.getElementById('teachersSearchInput');
  if (!listEl) return;

  const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
  let filtered = [...registeredTeachers];
  if (q) {
    filtered = filtered.filter(tch =>
      String(tch.idNumber || '').toLowerCase().includes(q) ||
      String(tch.name || '').toLowerCase().includes(q) ||
      String(tch.subject || '').toLowerCase().includes(q) ||
      getTeacherAssignedGradesArray(tch).join(' ').toLowerCase().includes(q)
    );
  }

  if (totalBadge) {
    totalBadge.textContent = `${filtered.length} ${filtered.length === 1 ? t('teacherSingular') : t('teacherPlural')}`;
  }

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="text-center text-xs sm:text-sm text-stone-400 py-8">${currentLang === 'en' ? 'No registered teachers found.' : 'لا يوجد مدرسون مسجلون حالياً.'}</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(tch => {
    const docId = tch.id || tch.idNumber;
    const gradesStr = getTeacherAssignedGradesArray(tch).join(' • ');
    return `
      <div class="bg-paper border border-stone-200 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3">
        <div class="min-w-0 flex-1 flex flex-wrap items-center gap-2">
          <span dir="ltr" class="bg-sky-900 text-white font-mono text-xs font-bold px-2.5 py-0.5 rounded-md shrink-0">${escapeHtml(tch.idNumber)}</span>
          <span class="text-xs sm:text-sm font-bold text-ink truncate">${escapeHtml(getTeacherDisplayLabel(tch))}</span>
          <span class="bg-editorial/10 text-editorial text-[11px] font-bold px-2 py-0.5 rounded-md truncate">${escapeHtml(gradesStr)}</span>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button type="button" onclick="editRegisteredTeacher('${escapeHtml(docId)}')" class="text-stone-500 hover:text-editorial p-1.5 rounded-lg hover:bg-stone-200/70 transition cursor-pointer" title="تعديل المدرس" aria-label="تعديل المدرس">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>
          </button>
          <button type="button" onclick="deleteRegisteredTeacher('${escapeHtml(docId)}')" class="text-stone-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition cursor-pointer" title="حذف المدرس" aria-label="حذف المدرس">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

async function handleManualStudentSubmit(e) {
  e.preventDefault();
  if (!isAdminMode) return;

  const originalDocId = (document.getElementById('stuOriginalIdInput').value || '').trim();
  const idNumber = normalizeStudentId(document.getElementById('stuIdInput').value);
  const name = document.getElementById('stuNameInput').value.trim();
  const grade = canonicalizeGrade(document.getElementById('stuGradeInput').value);
  if (!idNumber || !name || !grade) return;

  const commitStudentSave = async () => {
    const studentRecord = { id: idNumber, idNumber, name, grade };

    registeredStudents = registeredStudents.filter(s => {
      const sDocId = s.id || s.idNumber;
      const sNorm = normalizeStudentId(s.idNumber);
      if (originalDocId && (sDocId === originalDocId || sNorm === normalizeStudentId(originalDocId))) return false;
      if (sNorm === idNumber) return false;
      return true;
    });
    registeredStudents.unshift(studentRecord);

    saveData();
    cancelStudentEdit();
    updateStudentsCountBadge();
    renderRegisteredStudentsList();
    showToast(originalDocId
      ? (currentLang === 'en' ? 'Student details updated' : 'تم تحديث بيانات الطالب بنجاح')
      : (currentLang === 'en' ? 'Student saved to registry' : 'تم حفظ بيانات الطالب في السجل بنجاح'));
    if (originalDocId && normalizeStudentId(originalDocId) !== idNumber) {
      await fsDeleteDoc('registered_students', originalDocId);
    }
    await fsSaveDoc('registered_students', idNumber, { idNumber, name, grade });
  };

  if (originalDocId) {
    openCustomConfirmModal({
      mode: 'edit',
      title: 'تأكيد تعديل بيانات الطالب',
      message: `هل تريد حفظ التعديلات على بيانات الطالب "${name}"؟`,
      subMessage: `رقم الهوية: ${idNumber} • الصف: ${grade}`,
      onConfirm: commitStudentSave
    });
  } else {
    await commitStudentSave();
  }
}

function deleteRegisteredStudent(docId) {
  if (!isAdminMode) return;
  const target = registeredStudents.find(s => (s.id || s.idNumber) === docId || normalizeStudentId(s.idNumber) === normalizeStudentId(docId));
  openCustomConfirmModal({
    mode: 'delete',
    title: 'تأكيد حذف الطالب',
    message: `هل أنت متأكد من حذف الطالب "${target ? target.name : docId}" من السجل؟`,
    subMessage: 'سيتم إلغاء صلاحية دخول هذا الطالب برقم هويته.',
    onConfirm: async () => {
      if (document.getElementById('stuOriginalIdInput').value === docId) {
        cancelStudentEdit();
      }
      registeredStudents = registeredStudents.filter(s => (s.id || s.idNumber) !== docId && normalizeStudentId(s.idNumber) !== normalizeStudentId(docId));
      saveData();
      updateStudentsCountBadge();
      renderRegisteredStudentsList();
      showToast(currentLang === 'en' ? 'Student removed' : 'تم حذف الطالب من السجل');
      await fsDeleteDoc('registered_students', docId);
    }
  });
}

async function handleManualTeacherSubmit(e) {
  e.preventDefault();
  if (!isAdminMode) return;

  const originalDocId = (document.getElementById('tchOriginalIdInput').value || '').trim();
  const idNumber = normalizeStudentId(document.getElementById('tchIdInput').value);
  const name = document.getElementById('tchNameInput').value.trim();
  const subject = document.getElementById('tchSubjectInput').value.trim();
  const assignedGrades = Array.from(document.querySelectorAll('#tchGradesCheckboxes input[name="tchGradeOption"]:checked'))
    .map(cb => canonicalizeGrade(cb.value))
    .filter(Boolean);

  if (!idNumber || !name || !subject) return;
  if (assignedGrades.length === 0) {
    showToast(currentLang === 'en' ? 'Please select at least one grade' : 'يرجى اختيار صف واحد على الأقل للمدرس');
    return;
  }

  const commitTeacherSave = async () => {
    const teacherRecord = { id: idNumber, idNumber, name, subject, assignedGrades };

    registeredTeachers = registeredTeachers.filter(t => {
      const tDocId = t.id || t.idNumber;
      const tNorm = normalizeStudentId(t.idNumber);
      if (originalDocId && (tDocId === originalDocId || tNorm === normalizeStudentId(originalDocId))) return false;
      if (tNorm === idNumber) return false;
      return true;
    });
    registeredTeachers.unshift(teacherRecord);

    saveData();
    cancelTeacherEdit();
    updateStudentsCountBadge();
    renderRegisteredTeachersList();
    showToast(originalDocId
      ? (currentLang === 'en' ? 'Teacher details updated' : 'تم تحديث بيانات المدرس بنجاح')
      : (currentLang === 'en' ? 'Teacher saved to registry' : 'تم حفظ بيانات المدرس في السجل بنجاح'));
    if (originalDocId && normalizeStudentId(originalDocId) !== idNumber) {
      await fsDeleteDoc('registered_teachers', originalDocId);
    }
    await fsSaveDoc('registered_teachers', idNumber, { idNumber, name, subject, assignedGrades });
  };

  if (originalDocId) {
    openCustomConfirmModal({
      mode: 'edit',
      title: 'تأكيد تعديل بيانات المدرس',
      message: `هل تريد حفظ التعديلات على بيانات المدرس "${name} - ${subject}"؟`,
      subMessage: `رقم الهوية: ${idNumber} • الصفوف: ${assignedGrades.join('، ')}`,
      onConfirm: commitTeacherSave
    });
  } else {
    await commitTeacherSave();
  }
}

function deleteRegisteredTeacher(docId) {
  if (!isAdminMode) return;
  const target = registeredTeachers.find(t => (t.id || t.idNumber) === docId || normalizeStudentId(t.idNumber) === normalizeStudentId(docId));
  openCustomConfirmModal({
    mode: 'delete',
    title: 'تأكيد حذف المدرس',
    message: `هل أنت متأكد من حذف المدرس "${target ? getTeacherDisplayLabel(target) : docId}" من السجل؟`,
    subMessage: 'سيتم إزالة صلاحية دخول هذا المدرس إلى لوحة المرفقات.',
    onConfirm: async () => {
      if (document.getElementById('tchOriginalIdInput').value === docId) {
        cancelTeacherEdit();
      }
      registeredTeachers = registeredTeachers.filter(t => (t.id || t.idNumber) !== docId && normalizeStudentId(t.idNumber) !== normalizeStudentId(docId));
      saveData();
      updateStudentsCountBadge();
      renderRegisteredTeachersList();
      showToast(currentLang === 'en' ? 'Teacher removed' : 'تم حذف المدرس من السجل');
      await fsDeleteDoc('registered_teachers', docId);
    }
  });
}

function exportStudentsToExcel() {
  if (!isAdminMode) return;
  if (typeof XLSX === 'undefined') {
    showToast(currentLang === 'en' ? 'Excel export library is unavailable' : 'مكتبة تصدير Excel غير متاحة حالياً');
    return;
  }

  const rows = registeredStudents.map(stu => ({
    idNumber: stu.idNumber || stu.id || '',
    name: stu.name || '',
    grade: stu.grade || ''
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows, {
    header: ['idNumber', 'name', 'grade']
  });
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Students');
  XLSX.writeFile(workbook, 'jothoor_students.xlsx');

  showToast(currentLang === 'en' ? 'Students exported to Excel' : 'تم تصدير قائمة الطلاب إلى ملف Excel');
}

async function handleStudentsFileImport(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  if (!isAdminMode) {
    e.target.value = '';
    return;
  }

  try {
    if (typeof XLSX === 'undefined') {
      showToast('مكتبة قراءة Excel غير متاحة حالياً');
      e.target.value = '';
      return;
    }

    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: 'array' });
    const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(firstSheet, { defval: '' });

    if (!rows || rows.length === 0) {
      showToast('الملف فارغ أو لا يحتوي على صفوف صالحة');
      e.target.value = '';
      return;
    }

    const importedRecords = [];
    for (const row of rows) {
      const keys = Object.keys(row);
      let rawId = '';
      let rawName = '';
      let rawGrade = '';

      for (const k of keys) {
        const lk = String(k).trim().toLowerCase();
        const val = String(row[k] ?? '').trim();
        if (!rawId && (lk === 'idnumber' || lk === 'id' || lk === 'studentid' || lk.includes('هوية') || lk.includes('رقم'))) {
          rawId = val;
        } else if (!rawName && (lk === 'name' || lk === 'studentname' || lk === 'fullname' || lk.includes('اسم'))) {
          rawName = val;
        } else if (!rawGrade && (lk === 'grade' || lk === 'class' || lk.includes('صف') || lk.includes('مرحلة'))) {
          rawGrade = val;
        }
      }

      if (!rawId && keys.length >= 1) rawId = String(row[keys[0]] ?? '').trim();
      if (!rawName && keys.length >= 2) rawName = String(row[keys[1]] ?? '').trim();
      if (!rawGrade && keys.length >= 3) rawGrade = String(row[keys[2]] ?? '').trim();

      const idNumber = normalizeStudentId(rawId);
      if (!idNumber) continue;

      importedRecords.push({
        id: idNumber,
        idNumber,
        name: rawName || 'طالب مسجل',
        grade: canonicalizeGrade(rawGrade) || 'غير محدد'
      });
    }

    if (importedRecords.length === 0) {
      showToast('لم يتم العثور على أرقام هوية صالحة داخل الملف');
      e.target.value = '';
      return;
    }

    const mapById = new Map(registeredStudents.map(s => [normalizeStudentId(s.idNumber), s]));
    for (const rec of importedRecords) {
      mapById.set(rec.idNumber, rec);
    }
    registeredStudents = Array.from(mapById.values());
    saveData();

    const fb = window.JothoorFirebase;
    if (fb && fb.ready && fb.writeBatch) {
      const CHUNK_SIZE = 400;
      for (let i = 0; i < importedRecords.length; i += CHUNK_SIZE) {
        const batch = fb.writeBatch(fb.db);
        const slice = importedRecords.slice(i, i + CHUNK_SIZE);
        for (const rec of slice) {
          const ref = fb.doc(fb.db, 'registered_students', rec.idNumber);
          batch.set(ref, {
            idNumber: rec.idNumber,
            name: rec.name,
            grade: rec.grade
          }, { merge: true });
        }
        await batch.commit();
      }
    }

    updateStudentsCountBadge();
    renderRegisteredStudentsList();
    showToast(currentLang === 'en'
      ? `Imported ${importedRecords.length} students successfully`
      : `تم استيراد ${importedRecords.length} طالب بنجاح إلى قاعدة البيانات`);
  } catch (err) {
    console.error('Student import failed:', err);
    showToast('حدث خطأ أثناء قراءة أو استيراد الملف');
  } finally {
    e.target.value = '';
  }
}

function openExamVerifyModal() {
  const errAlert = document.getElementById('examVerifyErrorAlert');
  const idInput = document.getElementById('examStudentIdInput');
  if (errAlert) errAlert.classList.add('hidden');
  if (idInput) idInput.value = '';

  document.getElementById('examVerifyModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    if (idInput) idInput.focus();
  }, 60);
}

function closeExamVerifyModal() {
  const errAlert = document.getElementById('examVerifyErrorAlert');
  if (errAlert) errAlert.classList.add('hidden');
  document.getElementById('examVerifyModal').classList.add('hidden');
  if (document.getElementById('attachmentsModal').classList.contains('hidden')) {
    document.body.style.overflow = '';
  }
}

async function verifyPersonById(cleanId) {
  const fb = window.JothoorFirebase;
  if (fb && fb.ready) {
    try {
      // 1. Check registered_teachers first
      const tchDirect = await fb.getDoc(fb.doc(fb.db, 'registered_teachers', cleanId));
      if (tchDirect.exists()) {
        return { role: 'teacher', record: { id: tchDirect.id, ...tchDirect.data() } };
      }
      const tchQ = fb.query(fb.collection(fb.db, 'registered_teachers'), fb.where('idNumber', '==', cleanId));
      const tchSnap = await fb.getDocs(tchQ);
      if (!tchSnap.empty) {
        const d = tchSnap.docs[0];
        return { role: 'teacher', record: { id: d.id, ...d.data() } };
      }

      // 2. Check registered_students
      const stuDirect = await fb.getDoc(fb.doc(fb.db, 'registered_students', cleanId));
      if (stuDirect.exists()) {
        return { role: 'student', record: { id: stuDirect.id, ...stuDirect.data() } };
      }
      const stuQ = fb.query(fb.collection(fb.db, 'registered_students'), fb.where('idNumber', '==', cleanId));
      const stuSnap = await fb.getDocs(stuQ);
      if (!stuSnap.empty) {
        const d = stuSnap.docs[0];
        return { role: 'student', record: { id: d.id, ...d.data() } };
      }
      const numId = Number(cleanId);
      if (!Number.isNaN(numId)) {
        const stuNumQ = fb.query(fb.collection(fb.db, 'registered_students'), fb.where('idNumber', '==', numId));
        const stuNumSnap = await fb.getDocs(stuNumQ);
        if (!stuNumSnap.empty) {
          const d = stuNumSnap.docs[0];
          return { role: 'student', record: { id: d.id, ...d.data() } };
        }
      }
      return null;
    } catch (err) {
      console.warn('Firestore ID verification error:', err);
    }
  }

  const localTeacher = registeredTeachers.find(t => normalizeStudentId(t.idNumber) === cleanId);
  if (localTeacher) return { role: 'teacher', record: localTeacher };

  const localStudent = registeredStudents.find(s => normalizeStudentId(s.idNumber) === cleanId);
  if (localStudent) return { role: 'student', record: localStudent };

  return null;
}

async function handleExamVerifySubmit(e) {
  e.preventDefault();

  const idInput = document.getElementById('examStudentIdInput');
  const errAlert = document.getElementById('examVerifyErrorAlert');
  const errText = document.getElementById('examVerifyErrorText');
  const submitBtn = document.getElementById('examVerifySubmitBtn');

  const cleanId = normalizeStudentId(idInput.value);
  if (!cleanId) return;

  try {
    if (submitBtn) submitBtn.disabled = true;
    if (errAlert) errAlert.classList.add('hidden');

    const match = await verifyPersonById(cleanId);
    if (!match) {
      if (errText) {
        errText.textContent = 'عذراً، رقم الهوية المدخل غير مسجل في سجل الطلاب أو المدرسين بمركز جذور التعليمي. يرجى التأكد من الرقم أو مراجعة الإدارة.';
      }
      if (errAlert) errAlert.classList.remove('hidden');
      idInput.focus();
      idInput.select();
      return;
    }

    if (match.role === 'teacher') {
      verifiedStudent = null;
      verifiedTeacher = {
        idNumber: match.record.idNumber || cleanId,
        name: match.record.name || 'مدرس',
        subject: match.record.subject || '',
        assignedGrades: getTeacherAssignedGradesArray(match.record)
      };
      selectedAttachmentTeacher = null;
      closeExamVerifyModal();
      showToast(`أهلاً بك ${getTeacherDisplayLabel(verifiedTeacher)}`);
      openVerifiedAttachmentsModal();
      return;
    }

    verifiedTeacher = null;
    verifiedStudent = {
      idNumber: match.record.idNumber || cleanId,
      name: match.record.name || 'طالب مسجل',
      grade: match.record.grade || ''
    };
    selectedAttachmentTeacher = null;
    closeExamVerifyModal();
    showToast(`أهلاً بك ${verifiedStudent.name} (${verifiedStudent.grade})`);
    openVerifiedAttachmentsModal();
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

async function handleInlinePortalSubmit(e) {
  e.preventDefault();
  const inlineInput = document.getElementById('heroPortalIdInput');
  const inlineBtn = document.getElementById('heroPortalSubmitBtn');
  const cleanId = normalizeStudentId(inlineInput ? inlineInput.value : '');
  if (!cleanId) return;

  try {
    if (inlineBtn) inlineBtn.disabled = true;
    const match = await verifyPersonById(cleanId);
    if (!match) {
      openExamVerifyModal();
      const modalInput = document.getElementById('examStudentIdInput');
      const errAlert = document.getElementById('examVerifyErrorAlert');
      const errText = document.getElementById('examVerifyErrorText');
      if (modalInput) modalInput.value = cleanId;
      if (errText) {
        errText.textContent = 'عذراً، رقم الهوية المدخل غير مسجل في سجل الطلاب أو المدرسين بمركز جذور التعليمي. يرجى التأكد من الرقم أو مراجعة الإدارة.';
      }
      if (errAlert) errAlert.classList.remove('hidden');
      if (modalInput) {
        modalInput.focus();
        modalInput.select();
      }
      return;
    }

    if (inlineInput) inlineInput.value = '';

    if (match.role === 'teacher') {
      verifiedStudent = null;
      verifiedTeacher = {
        idNumber: match.record.idNumber || cleanId,
        name: match.record.name || 'مدرس',
        subject: match.record.subject || '',
        assignedGrades: getTeacherAssignedGradesArray(match.record)
      };
      selectedAttachmentTeacher = null;
      showToast(`أهلاً بك ${getTeacherDisplayLabel(verifiedTeacher)}`);
      openVerifiedAttachmentsModal();
      return;
    }

    verifiedTeacher = null;
    verifiedStudent = {
      idNumber: match.record.idNumber || cleanId,
      name: match.record.name || 'طالب مسجل',
      grade: match.record.grade || ''
    };
    selectedAttachmentTeacher = null;
    showToast(`أهلاً بك ${verifiedStudent.name} (${verifiedStudent.grade})`);
    openVerifiedAttachmentsModal();
  } finally {
    if (inlineBtn) inlineBtn.disabled = false;
  }
}

// =========================================================
// STUDY ATTACHMENTS MODAL (ROLE-BASED ROUTING)
// =========================================================
function extractDriveId(url) {
  if (!url) return '';
  const pathMatch = url.match(/\/file\/(?:u\/\d+\/)?d\/([A-Za-z0-9_-]+)/i);
  if (pathMatch && pathMatch[1]) return pathMatch[1];
  try {
    const parsed = new URL(url.startsWith('http') ? url : 'https://' + url);
    return parsed.searchParams.get('id') || '';
  } catch (e) {
    const qMatch = url.match(/[?&]id=([A-Za-z0-9_-]+)/i);
    return (qMatch && qMatch[1]) ? qMatch[1] : '';
  }
}

function openAttachmentsModal() {
  if (isAdminMode) {
    closeExamVerifyModal();
    openVerifiedAttachmentsModal();
    return;
  }
  if (!verifiedStudent && !verifiedTeacher) {
    openExamVerifyModal();
    return;
  }
  openVerifiedAttachmentsModal();
}

function configureAttachmentFormForRole() {
  const formWrap = document.getElementById('attAdminFormWrap');
  const gradeInput = document.getElementById('attGradeInput');
  const teacherGradeSelect = document.getElementById('attTeacherGradeSelect');
  const teacherInput = document.getElementById('attTeacherInput');

  if (!formWrap) return;

  // Strict role separation: Only verified teachers (not admin) can add/edit attachments
  if (verifiedTeacher && !isAdminMode) {
    formWrap.classList.remove('hidden');
    const label = getTeacherDisplayLabel(verifiedTeacher);
    teacherInput.value = label;
    teacherInput.readOnly = true;
    teacherInput.setAttribute('readonly', 'readonly');
    teacherInput.classList.add('bg-stone-100', 'text-stone-700', 'cursor-not-allowed');

    const grades = [...new Set(getTeacherAssignedGradesArray(verifiedTeacher).map(canonicalizeGrade).filter(Boolean))];
    if (grades.length > 0) {
      gradeInput.classList.add('hidden');
      gradeInput.required = false;
      teacherGradeSelect.classList.remove('hidden');
      teacherGradeSelect.required = true;
      teacherGradeSelect.innerHTML = grades.map(g => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('');
    } else {
      teacherGradeSelect.classList.add('hidden');
      teacherGradeSelect.required = false;
      gradeInput.classList.remove('hidden');
      gradeInput.required = true;
    }
    return;
  }

  formWrap.classList.add('hidden');
}

function openVerifiedAttachmentsModal() {
  syncAdminVisibility();
  configureAttachmentFormForRole();
  cancelAttachmentEdit();
  selectedAttachmentTeacher = null;
  populateAttachmentFilters();
  closeAttachmentPreview();
  renderStudentStarGamification();
  renderAttachmentsView();
  document.getElementById('attachmentsModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeAttachmentsModal() {
  closeAttachmentPreview();
  selectedAttachmentTeacher = null;
  document.getElementById('attachmentsModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function populateAttachmentFilters() {
  const gradeSel = document.getElementById('attFilterGrade');
  if (!gradeSel) return;
  const prevGrade = gradeSel.value;

  const visiblePool = isAdminMode ? attachments : attachments.filter(a => !a.hidden);
  const grades = Array.from(new Set(visiblePool.map(a => a.grade).filter(Boolean)));

  gradeSel.innerHTML = `<option value="الكل">${t('attAllGrades')}</option>` +
    grades.map(g => `<option value="${escapeHtml(g)}">${escapeHtml(trText(g))}</option>`).join('');

  if (grades.includes(prevGrade)) gradeSel.value = prevGrade;
}

function onAdminGradeFilterChange() {
  selectedAttachmentTeacher = null;
  renderAttachmentsView();
}

function getScopedAttachmentsForCurrentUser() {
  if (isAdminMode) {
    const gFilter = document.getElementById('attFilterGrade') ? document.getElementById('attFilterGrade').value : 'الكل';
    return gFilter === 'الكل' ? [...attachments] : attachments.filter(a => a.grade === gFilter);
  }
  if (verifiedTeacher) {
    return attachments.filter(a => doesAttachmentBelongToTeacher(a, verifiedTeacher));
  }
  if (verifiedStudent && verifiedStudent.grade) {
    return attachments.filter(a => !a.hidden && gradesMatch(verifiedStudent.grade, a.grade));
  }
  return [];
}

function selectAttachmentTeacher(teacherName) {
  selectedAttachmentTeacher = teacherName;
  renderAttachmentsView();
}

function backToTeachersGrid() {
  selectedAttachmentTeacher = null;
  renderAttachmentsView();
}

function renderStudentStarGamification() {
  const banner = document.getElementById('studentStarBanner');
  if (!banner) return;

  if (!verifiedStudent || isAdminMode || verifiedTeacher) {
    banner.classList.add('hidden');
    return;
  }

  banner.classList.remove('hidden');
  const titleEl = document.getElementById('studentWelcomeTitle');
  if (titleEl) {
    titleEl.textContent = currentLang === 'en'
      ? `Welcome, ${verifiedStudent.name}!`
      : `أهلاً بك يا ${verifiedStudent.name}!`;
  }
}

async function recordExamAttendanceForStudent(att) {
  if (!verifiedStudent || isAdminMode || verifiedTeacher || !att || att.type !== 'exam') return;

  const cleanId = normalizeStudentId(verifiedStudent.idNumber);
  const logDocId = `${att.id}_${cleanId}`;
  const existing = examAttendanceLogs.find(l => l.id === logDocId || (l.examId === att.id && normalizeStudentId(l.studentId) === cleanId));
  if (existing) return;

  const nowIso = new Date().toISOString();
  const logRecord = {
    id: logDocId,
    examId: att.id,
    examTitle: att.description || att.grade,
    grade: att.grade,
    teacher: att.teacher,
    studentId: cleanId,
    studentName: verifiedStudent.name,
    timestamp: nowIso
  };

  examAttendanceLogs.unshift(logRecord);
  saveData();
  await fsSaveDoc('exam_attendance', logDocId, logRecord);
}

function renderAttachmentsView() {
  const verifiedBar = document.getElementById('attVerifiedStudentBar');
  const verifiedTeacherBar = document.getElementById('attVerifiedTeacherBar');
  const adminControlsBar = document.getElementById('attAdminControlsBar');
  const teacherDetailBar = document.getElementById('attTeacherDetailBar');
  const teachersGrid = document.getElementById('attTeachersGrid');
  const itemsList = document.getElementById('attachmentsList');
  const countBadge = document.getElementById('attCountBadge');

  if (verifiedBar) {
    verifiedBar.classList.add('hidden');
    verifiedBar.classList.remove('flex');
  }
  if (verifiedTeacherBar) {
    verifiedTeacherBar.classList.add('hidden');
    verifiedTeacherBar.classList.remove('flex');
  }
  if (adminControlsBar) {
    adminControlsBar.classList.add('hidden');
    adminControlsBar.classList.remove('flex');
  }

  if (isAdminMode) {
    if (adminControlsBar) {
      adminControlsBar.classList.remove('hidden');
      adminControlsBar.classList.add('flex');
    }
  } else if (verifiedTeacher) {
    if (verifiedTeacherBar) {
      verifiedTeacherBar.classList.remove('hidden');
      verifiedTeacherBar.classList.add('flex');
    }
    const tNameEl = document.getElementById('attVerifiedTeacherName');
    const tGradesEl = document.getElementById('attVerifiedTeacherGradesBadge');
    if (tNameEl) tNameEl.textContent = getTeacherDisplayLabel(verifiedTeacher);
    if (tGradesEl) tGradesEl.textContent = getTeacherAssignedGradesArray(verifiedTeacher).join(' • ');
  } else if (verifiedStudent) {
    if (verifiedBar) {
      verifiedBar.classList.remove('hidden');
      verifiedBar.classList.add('flex');
    }
    const nameEl = document.getElementById('attVerifiedStudentName');
    const gradeEl = document.getElementById('attVerifiedStudentGrade');
    if (nameEl) nameEl.textContent = verifiedStudent.name;
    if (gradeEl) gradeEl.textContent = verifiedStudent.grade;
  }

  const scoped = getScopedAttachmentsForCurrentUser();

  // Teacher Private Dashboard: directly show only their own lessons & exams
  if (verifiedTeacher && !isAdminMode) {
    if (teacherDetailBar) teacherDetailBar.classList.add('hidden');
    if (teachersGrid) teachersGrid.classList.add('hidden');
    if (itemsList) {
      itemsList.classList.remove('hidden');
      itemsList.classList.add('flex');
    }
    if (countBadge) {
      countBadge.textContent = `${scoped.length} ${scoped.length === 1 ? t('attSingular') : t('attPlural')}`;
    }
    renderAttachmentCardsInto(itemsList, scoped);
    return;
  }

  // Step 2 (Student / Admin): Inside a specific Teacher's Lessons & Exams
  if (selectedAttachmentTeacher) {
    const teacherItems = scoped.filter(a => a.teacher === selectedAttachmentTeacher);
    if (teacherItems.length === 0) {
      selectedAttachmentTeacher = null;
      renderAttachmentsView();
      return;
    }

    if (teachersGrid) teachersGrid.classList.add('hidden');
    if (itemsList) {
      itemsList.classList.remove('hidden');
      itemsList.classList.add('flex');
    }
    if (teacherDetailBar) teacherDetailBar.classList.remove('hidden');

    const tTitle = document.getElementById('attSelectedTeacherTitle');
    const tSub = document.getElementById('attSelectedTeacherSub');
    const gradesSummary = Array.from(new Set(teacherItems.map(i => trText(i.grade)))).join(' • ');
    if (tTitle) tTitle.textContent = trText(selectedAttachmentTeacher);
    if (tSub) tSub.textContent = gradesSummary;

    if (countBadge) {
      countBadge.textContent = `${teacherItems.length} ${teacherItems.length === 1 ? t('attSingular') : t('attPlural')}`;
    }

    renderAttachmentCardsInto(itemsList, teacherItems);
    return;
  }

  // Step 1 (Student / Admin): Teacher / Subject Cards Grid
  if (teacherDetailBar) teacherDetailBar.classList.add('hidden');
  if (itemsList) {
    itemsList.classList.add('hidden');
    itemsList.classList.remove('flex');
  }
  if (teachersGrid) teachersGrid.classList.remove('hidden');

  const teacherMap = new Map();
  for (const att of scoped) {
    const key = att.teacher || (currentLang === 'en' ? 'Teacher' : 'مدرس');
    if (!teacherMap.has(key)) {
      teacherMap.set(key, {
        teacher: key,
        lessonsCount: 0,
        examsCount: 0,
        grades: new Set()
      });
    }
    const entry = teacherMap.get(key);
    if (att.type === 'exam') entry.examsCount += 1;
    else entry.lessonsCount += 1;
    if (att.grade) entry.grades.add(att.grade);
  }

  const teacherCards = Array.from(teacherMap.values());
  if (countBadge) {
    countBadge.textContent = `${teacherCards.length} ${teacherCards.length === 1 ? t('teacherSingular') : t('teacherPlural')}`;
  }

  if (teacherCards.length === 0) {
    teachersGrid.innerHTML = `<div class="col-span-full text-center text-xs sm:text-sm text-stone-400 py-10">${t('noTeachersForGrade')}</div>`;
    return;
  }

  teachersGrid.innerHTML = teacherCards.map(tc => {
    const gradesLabel = Array.from(tc.grades).map(g => trText(g)).join(' • ');
    return `
      <button type="button" onclick="selectAttachmentTeacher('${escapeHtml(tc.teacher)}')" class="group text-start bg-paper hover:bg-white border border-stone-200 hover:border-editorial/50 hover:shadow-md rounded-2xl p-4 flex items-center justify-between gap-3 transition cursor-pointer">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-11 h-11 rounded-xl bg-editorial/10 group-hover:bg-editorial text-editorial group-hover:text-white flex items-center justify-center transition shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
          </div>
          <div class="min-w-0">
            <div class="text-sm sm:text-base font-bold text-ink group-hover:text-editorial transition truncate">${escapeHtml(trText(tc.teacher))}</div>
            <div class="text-[11px] font-semibold text-stone-500 truncate mt-0.5">${escapeHtml(gradesLabel)}</div>
            <div class="flex flex-wrap items-center gap-1.5 mt-2">
              <span class="bg-sky-50 text-sky-700 border border-sky-200 text-[10px] font-bold px-2 py-0.5 rounded-md">${tc.lessonsCount} ${t('attTypeLesson')}</span>
              <span class="bg-amber-100 text-amber-800 border border-amber-200 text-[10px] font-bold px-2 py-0.5 rounded-md">${tc.examsCount} ${t('attTypeExam')}</span>
            </div>
          </div>
        </div>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4 text-stone-400 group-hover:text-editorial transition" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
      </button>
    `;
  }).join('');
}

function getAttachmentTimestampMs(att) {
  if (!att) return 0;
  if (typeof att.createdAt === 'number' && !isNaN(att.createdAt)) return att.createdAt;
  if (att.date) {
    const parsed = Date.parse(att.date);
    if (!isNaN(parsed)) return parsed;
  }
  const idMatch = String(att.id || '').match(/^att-(\d{10,})/);
  return idMatch ? parseInt(idMatch[1], 10) : 0;
}

function formatAttachmentDateTime(att) {
  if (!att) return '';
  const raw = att.date || (att.createdAt ? new Date(att.createdAt).toISOString() : '');
  if (!raw) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(raw).trim())) {
    return formatArabicDate(raw);
  }
  const d = new Date(raw);
  if (isNaN(d.getTime())) return formatArabicDate(raw);
  const datePart = formatNumericDDMMYYYY(d);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${datePart} - ${hh}:${mm}`;
}

function renderAttachmentCardsInto(list, filtered) {
  if (filtered.length === 0) {
    list.innerHTML = `<div class="col-span-full text-center text-xs sm:text-sm text-stone-400 py-8">${t('attEmpty')}</div>`;
    return;
  }

  const sorted = [...filtered].sort((a, b) => getAttachmentTimestampMs(b) - getAttachmentTimestampMs(a));
  const canManageAll = !!verifiedTeacher && !isAdminMode;
  list.innerHTML = sorted.map(att => {
    const isHidden = !!att.hidden;
    const isExam = att.type === 'exam';
    const cardCls = isHidden
      ? 'w-full cursor-pointer bg-stone-100/80 hover:bg-stone-100 border border-dashed border-stone-300 hover:border-editorial/40 opacity-65 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 transition'
      : 'w-full cursor-pointer bg-paper hover:bg-white border border-stone-200 hover:border-editorial/40 hover:shadow-sm rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 transition';
    const typeBadge = isExam
      ? `<span class="bg-amber-100 text-amber-800 border border-amber-200 text-[10px] font-bold px-2 py-0.5 rounded-md inline-flex items-center gap-1 shrink-0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3 h-3" aria-hidden="true"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg><span>${t('attTypeExam')}</span></span>`
      : `<span class="bg-sky-50 text-sky-700 border border-sky-200 text-[10px] font-bold px-2 py-0.5 rounded-md inline-flex items-center gap-1 shrink-0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3 h-3" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg><span>${t('attTypeLesson')}</span></span>`;
    const hiddenBadge = (canManageAll && isHidden)
      ? `<span class="bg-stone-700 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0">${t('attHiddenBadge')}</span>`
      : '';

    const takenCount = isExam
      ? examAttendanceLogs.filter(l => l.examId === att.id).length
      : 0;

    const attendanceBtn = ((isAdminMode || verifiedTeacher) && isExam)
      ? `<button type="button" onclick="event.stopPropagation(); openExamAttendanceModal('${att.id}')" class="bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 text-[11px] font-bold px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1 shrink-0 transition cursor-pointer" title="سجل الحضور">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <span>${t('attendanceBtnShort')} (${takenCount})</span>
        </button>`
      : '';

    const manageBtns = canCurrentUserModifyAttachment(att)
      ? `<div class="flex items-center gap-1 shrink-0" onclick="event.stopPropagation()">
          <button type="button" onclick="editAttachment('${att.id}')" class="p-1.5 rounded-lg bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 transition cursor-pointer" title="تعديل">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>
          </button>
          <button type="button" onclick="deleteAttachment('${att.id}')" class="p-1.5 rounded-lg bg-white hover:bg-red-50 text-red-600 border border-stone-200 transition cursor-pointer" title="حذف">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
          </button>
        </div>`
      : '';

    const actionPill = isExam
      ? `<button type="button" onclick="event.stopPropagation(); previewAttachment('${att.id}')" class="bg-editorial hover:bg-red-900 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 shrink-0 shadow-sm transition cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5" aria-hidden="true"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg><span>${t('attStartExamBtn')}</span></button>`
      : `<button type="button" onclick="event.stopPropagation(); previewAttachment('${att.id}')" class="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-bold px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 shrink-0 transition cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg><span>${t('attPreviewShort')}</span></button>`;

    return `
    <div onclick="previewAttachment('${att.id}')" class="${cardCls}">
      <div class="min-w-0 flex-1 space-y-1">
        <div class="flex flex-wrap items-center gap-1.5">
          ${typeBadge}
          ${hiddenBadge}
          <span class="text-xs sm:text-sm font-bold text-ink leading-snug break-words">${escapeHtml(trText(att.description || att.grade))}</span>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-stone-600">
          <span class="bg-editorial/10 text-editorial font-bold px-2 py-0.5 rounded-md">${escapeHtml(trText(att.grade))}</span>
          <span class="text-stone-300">•</span>
          <span class="font-semibold text-stone-700">${escapeHtml(trText(att.teacher))}</span>
          <span class="text-stone-300">•</span>
          <span dir="ltr" class="font-mono text-[11px] text-stone-500 tabular-nums">${formatAttachmentDateTime(att)}</span>
        </div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        ${attendanceBtn}
        ${manageBtns}
        ${actionPill}
      </div>
    </div>
  `;
  }).join('');
}

function openExamAttendanceModal(examId) {
  activeAttendanceExamId = examId;
  examAttendanceFilter = 'all';
  renderExamAttendanceModal();
  document.getElementById('examAttendanceModal').classList.remove('hidden');
}

function closeExamAttendanceModal() {
  activeAttendanceExamId = null;
  document.getElementById('examAttendanceModal').classList.add('hidden');
}

function setExamAttendanceFilter(filter) {
  examAttendanceFilter = filter;
  renderExamAttendanceModal();
}

function formatAttendanceTimestamp(isoStr) {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  if (isNaN(d.getTime())) return isoStr;
  const datePart = formatNumericDDMMYYYY(d);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${datePart} - ${hh}:${mm}`;
}

function renderExamAttendanceModal() {
  if (!activeAttendanceExamId) return;
  const exam = attachments.find(a => a.id === activeAttendanceExamId);
  if (!exam) return;

  const subEl = document.getElementById('attendanceExamSubtitle');
  if (subEl) subEl.textContent = `${exam.description || ''} • ${exam.grade}`;

  const eligibleStudents = registeredStudents.filter(s => gradesMatch(s.grade, exam.grade));
  const examLogs = examAttendanceLogs.filter(l => l.examId === exam.id);
  const logByStudentId = new Map(examLogs.map(l => [normalizeStudentId(l.studentId), l]));

  const rows = eligibleStudents.map(stu => {
    const cleanId = normalizeStudentId(stu.idNumber);
    const log = logByStudentId.get(cleanId);
    return {
      studentId: stu.idNumber,
      studentName: stu.name,
      grade: stu.grade,
      took: !!log,
      timestamp: log ? log.timestamp : ''
    };
  });

  // Also include any logged student whose grade may have been edited later
  for (const log of examLogs) {
    const cleanId = normalizeStudentId(log.studentId);
    if (!rows.some(r => normalizeStudentId(r.studentId) === cleanId)) {
      rows.push({
        studentId: log.studentId,
        studentName: log.studentName || 'طالب مسجل',
        grade: log.grade || exam.grade,
        took: true,
        timestamp: log.timestamp
      });
    }
  }

  const takenCount = rows.filter(r => r.took).length;
  const missedCount = rows.filter(r => !r.took).length;

  document.getElementById('attStatsTotalStudents').textContent = rows.length;
  document.getElementById('attStatsTakenCount').textContent = takenCount;
  document.getElementById('attStatsMissedCount').textContent = missedCount;

  const activeBtnCls = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-ink text-white transition cursor-pointer';
  const inactiveBtnCls = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-stone-100 text-stone-700 hover:bg-stone-200 transition cursor-pointer';
  document.getElementById('attFilterAllBtn').className = examAttendanceFilter === 'all' ? activeBtnCls : inactiveBtnCls;
  document.getElementById('attFilterTakenBtn').className = examAttendanceFilter === 'taken' ? activeBtnCls : inactiveBtnCls;
  document.getElementById('attFilterMissedBtn').className = examAttendanceFilter === 'missed' ? activeBtnCls : inactiveBtnCls;

  let displayRows = rows;
  if (examAttendanceFilter === 'taken') displayRows = rows.filter(r => r.took);
  else if (examAttendanceFilter === 'missed') displayRows = rows.filter(r => !r.took);

  const listEl = document.getElementById('examAttendanceList');
  if (displayRows.length === 0) {
    listEl.innerHTML = `<div class="text-center text-xs sm:text-sm text-stone-400 py-8">${currentLang === 'en' ? 'No student records in this category.' : 'لا توجد سجلات طلاب في هذا التصنيف.'}</div>`;
    return;
  }

  listEl.innerHTML = displayRows.map(r => {
    if (r.took) {
      return `
        <div class="bg-emerald-50/60 border border-emerald-200 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2 min-w-0">
            <span dir="ltr" class="bg-ink text-white font-mono text-xs font-bold px-2 py-0.5 rounded-md shrink-0">${escapeHtml(r.studentId)}</span>
            <span class="text-xs sm:text-sm font-bold text-ink truncate">${escapeHtml(r.studentName)}</span>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span dir="ltr" class="font-mono text-[11px] font-bold text-emerald-800">${formatAttendanceTimestamp(r.timestamp)}</span>
            <span class="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">${currentLang === 'en' ? 'Took Exam' : 'حضر الاختبار'}</span>
          </div>
        </div>
      `;
    }
    return `
      <div class="bg-red-50/50 border border-red-200 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2 min-w-0">
          <span dir="ltr" class="bg-stone-700 text-white font-mono text-xs font-bold px-2 py-0.5 rounded-md shrink-0">${escapeHtml(r.studentId)}</span>
          <span class="text-xs sm:text-sm font-bold text-ink truncate">${escapeHtml(r.studentName)}</span>
        </div>
        <span class="bg-red-100 text-red-800 border border-red-200 text-[10px] font-bold px-2.5 py-0.5 rounded-md shrink-0">${currentLang === 'en' ? 'Missed' : 'لم يتقدم بعد'}</span>
      </div>
    `;
  }).join('');
}

function editAttachment(id) {
  const att = attachments.find(a => a.id === id);
  if (!att || !canCurrentUserModifyAttachment(att)) return;

  const formWrap = document.getElementById('attAdminFormWrap');
  if (formWrap) {
    formWrap.classList.remove('hidden');
    formWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  document.getElementById('attEditId').value = att.id;
  document.getElementById('attTypeInput').value = att.type === 'exam' ? 'exam' : 'lesson';

  const sel = document.getElementById('attTeacherGradeSelect');
  const gradeInput = document.getElementById('attGradeInput');
  if (sel && !sel.classList.contains('hidden')) {
    setSelectGradeValue(sel, att.grade || '');
  } else if (gradeInput) {
    setSelectGradeValue(gradeInput, att.grade || '');
  }

  const teacherInput = document.getElementById('attTeacherInput');
  if (teacherInput) {
    teacherInput.value = getTeacherDisplayLabel(verifiedTeacher);
    teacherInput.readOnly = true;
  }

  document.getElementById('attDescInput').value = att.description || '';
  document.getElementById('attDriveUrlInput').value = att.driveUrl || '';

  document.getElementById('attFormHeadingText').textContent = t('attEditHeading');
  document.getElementById('attSubmitBtnText').textContent = t('attSaveBtn');
  document.getElementById('attCancelEditBtn').classList.remove('hidden');
  document.getElementById('attDescInput').focus();
}

function cancelAttachmentEdit() {
  document.getElementById('attEditId').value = '';
  document.getElementById('attTypeInput').value = 'lesson';
  if (verifiedTeacher && !isAdminMode) {
    const teacherInput = document.getElementById('attTeacherInput');
    if (teacherInput) {
      teacherInput.value = getTeacherDisplayLabel(verifiedTeacher);
      teacherInput.readOnly = true;
    }
    const sel = document.getElementById('attTeacherGradeSelect');
    if (sel && sel.options.length > 0) sel.selectedIndex = 0;
  } else {
    document.getElementById('attGradeInput').value = '';
    document.getElementById('attTeacherInput').value = '';
  }
  document.getElementById('attDescInput').value = '';
  document.getElementById('attDriveUrlInput').value = '';

  document.getElementById('attFormHeadingText').textContent = t('addAttachmentHeading');
  document.getElementById('attSubmitBtnText').textContent = t('attAddBtn');
  document.getElementById('attCancelEditBtn').classList.add('hidden');
}

function toggleAttachmentHidden(id) {
  const att = attachments.find(a => a.id === id);
  if (!att || !canCurrentUserModifyAttachment(att)) return;
  att.hidden = !att.hidden;
  saveData();
  fsSaveDoc('attachments', att.id, att);
  populateAttachmentFilters();
  renderAttachmentsView();
  renderStats();
  showToast(att.hidden
    ? (currentLang === 'en' ? 'Attachment hidden from visitors' : 'تم إخفاء المرفق عن الزوار')
    : (currentLang === 'en' ? 'Attachment visible to visitors' : 'تم إظهار المرفق للزوار'));
}
const ATTACHMENT_UPLOAD_WEBHOOK = 'https://script.google.com/macros/s/AKfycby7B8dZ3QRNBXLYcnRLDTmarATlNz4qCrHboYBLi_p7Byt8-x5NmeJsSYZuBR7LycKdLw/exec';

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const commaIdx = result.indexOf(',');
      resolve(commaIdx !== -1 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(reader.error || new Error('File read failed'));
    reader.readAsDataURL(file);
  });
}

async function handleAttachmentFileUpload(e) {
  const inputEl = e && e.target ? e.target : document.getElementById('attFileUploadInput');
  const file = inputEl && inputEl.files ? inputEl.files[0] : null;
  if (!file) return;

  const uploadBtn = document.getElementById('attUploadFileBtn');
  const spinner = document.getElementById('attUploadBtnSpinner');
  const label = document.getElementById('attUploadBtnLabel');
  const urlInput = document.getElementById('attDriveUrlInput');
  const teacherInput = document.getElementById('attTeacherInput');

  if (uploadBtn) uploadBtn.disabled = true;
  if (spinner) spinner.classList.remove('hidden');
  if (label) label.textContent = currentLang === 'en' ? 'Uploading...' : 'جاري الرفع...';
  if (urlInput) urlInput.disabled = true;

  try {
    const base64 = await readFileAsBase64(file);
    const mimeType = file.type || 'application/octet-stream';
    const fileName = file.name || 'attachment';
    const teacher = (teacherInput ? teacherInput.value.trim() : '') || getTeacherDisplayLabel(verifiedTeacher) || '';

    const res = await fetch(ATTACHMENT_UPLOAD_WEBHOOK, {
      method: 'POST',
      body: JSON.stringify({ base64, mimeType, fileName, teacher })
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    const uploadedUrl = (data && (data.url || data.fileUrl || data.link)) ? String(data.url || data.fileUrl || data.link).trim() : '';
    if (!uploadedUrl) {
      throw new Error('Missing URL in response');
    }

    if (urlInput) {
      urlInput.value = uploadedUrl;
    }
    showToast(currentLang === 'en' ? 'File uploaded and link filled' : 'تم رفع الملف وإدراج الرابط بنجاح');
  } catch (err) {
    console.warn('Attachment file upload failed:', err);
    showToast(currentLang === 'en' ? 'Upload failed. Please try again or paste a link.' : 'تعذر رفع الملف، يرجى المحاولة مرة أخرى أو إدخال الرابط يدوياً');
  } finally {
    if (uploadBtn) uploadBtn.disabled = false;
    if (spinner) spinner.classList.add('hidden');
    if (label) label.textContent = '📎 رفع ملف';
    if (urlInput) urlInput.disabled = false;
    if (inputEl) inputEl.value = '';
  }
}

async function handleAddAttachment(e) {
  if (e) e.preventDefault();
  if (!verifiedTeacher || isAdminMode) return;

  const editId = (document.getElementById('attEditId').value || '').trim();
  const updatedType = document.getElementById('attTypeInput').value === 'exam' ? 'exam' : 'lesson';
  const teacherGradeSel = document.getElementById('attTeacherGradeSelect');
  const updatedGrade = canonicalizeGrade(
    (teacherGradeSel && !teacherGradeSel.classList.contains('hidden'))
      ? teacherGradeSel.value
      : document.getElementById('attGradeInput').value
  );
  const updatedTeacher = getTeacherDisplayLabel(verifiedTeacher);
  const updatedTeacherId = verifiedTeacher.idNumber;
  const updatedDescription = document.getElementById('attDescInput').value.trim();
  const updatedDriveUrl = document.getElementById('attDriveUrlInput').value.trim();
  if (!updatedGrade || !updatedTeacher || !updatedDescription || !updatedDriveUrl) return;

  if (editId) {
    const snapshotPayload = {
      id: editId,
      type: updatedType,
      grade: updatedGrade,
      teacher: updatedTeacher,
      teacherId: updatedTeacherId,
      description: updatedDescription,
      driveUrl: updatedDriveUrl
    };

    openCustomConfirmModal({
      mode: 'edit',
      title: 'تأكيد تعديل المرفق الدراسي',
      message: `هل تريد حفظ التعديلات على "${snapshotPayload.description}"؟`,
      subMessage: `الصف: ${snapshotPayload.grade} • النوع: ${snapshotPayload.type === 'exam' ? 'اختبار إلكتروني' : 'درس / ملخص'}`,
      onConfirm: async () => {
        const idx = attachments.findIndex(a => a.id === snapshotPayload.id);
        let updatedRecord = null;
        if (idx !== -1 && canCurrentUserModifyAttachment(attachments[idx])) {
          updatedRecord = {
            ...attachments[idx],
            type: snapshotPayload.type,
            grade: snapshotPayload.grade,
            teacher: snapshotPayload.teacher,
            teacherId: snapshotPayload.teacherId,
            description: snapshotPayload.description,
            driveUrl: snapshotPayload.driveUrl
          };
          attachments[idx] = updatedRecord;
          saveData();
        }
        cancelAttachmentEdit();
        populateAttachmentFilters();
        renderAttachmentsView();
        renderStats();
        showToast(currentLang === 'en' ? 'Attachment updated' : 'تم حفظ تعديلات المرفق الدراسي بنجاح');
        if (updatedRecord) {
          await fsSaveDoc('attachments', snapshotPayload.id, updatedRecord);
        }
      }
    });
    return;
  }

  const now = new Date();
  const newAtt = {
    id: 'att-' + now.getTime(),
    type: updatedType,
    grade: updatedGrade,
    teacher: updatedTeacher,
    teacherId: updatedTeacherId,
    description: updatedDescription,
    driveUrl: updatedDriveUrl,
    hidden: false,
    date: now.toISOString(),
    createdAt: now.getTime()
  };
  attachments.unshift(newAtt);
  saveData();
  if (e && e.target) e.target.reset();
  configureAttachmentFormForRole();
  populateAttachmentFilters();
  renderAttachmentsView();
  renderStats();
  showToast(currentLang === 'en' ? 'Study attachment added' : 'تمت إضافة المرفق الدراسي بنجاح');
  await fsSaveDoc('attachments', newAtt.id, newAtt);
}

function deleteAttachment(id) {
  const att = attachments.find(a => a.id === id);
  if (!att || !canCurrentUserModifyAttachment(att)) return;
  openCustomConfirmModal({
    mode: 'delete',
    title: 'تأكيد حذف المرفق الدراسي',
    message: `هل أنت متأكد من حذف "${att.description || att.grade}"؟`,
    subMessage: 'سيتم حذف هذا المرفق نهائياً ولن يظهر للطلاب.',
    onConfirm: async () => {
      if (document.getElementById('attEditId').value === id) {
        cancelAttachmentEdit();
      }
      attachments = attachments.filter(a => a.id !== id);
      saveData();
      await fsDeleteDoc('attachments', id);
      populateAttachmentFilters();
      renderAttachmentsView();
      renderStats();
      showToast(currentLang === 'en' ? 'Attachment removed' : 'تم حذف المرفق');
    }
  });
}

function formatAttachmentEmbedUrl(rawUrl) {
  if (!rawUrl) return '';
  const url = rawUrl.trim();
  if (/docs\.google\.com\/forms/i.test(url)) {
    try {
      const parsed = new URL(url.startsWith('http') ? url : 'https://' + url);
      if (!/\/d\/e\/|\/d\//i.test(parsed.pathname)) {
        return '';
      }
      parsed.pathname = parsed.pathname.replace(/\/edit$/i, '/viewform');
      parsed.searchParams.set('embedded', 'true');
      return parsed.toString();
    } catch (e) {
      return '';
    }
  }
  const driveId = extractDriveId(url);
  if (driveId) {
    if (driveId === '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms') return '';
    return `https://drive.google.com/file/d/${driveId}/preview`;
  }
  return url;
}

function isEmbeddablePreviewUrl(url) {
  if (!url) return false;
  return /(drive\.google\.com\/file\/d\/|docs\.google\.com\/forms\/d\/|youtube\.com\/embed\/|\.pdf(\?|#|$))/i.test(url);
}

let activePreviewAttachmentId = null;

function updatePreviewAdminHeaderState(att) {
  const adminActions = document.getElementById('attPreviewAdminActions');
  const hideBtn = document.getElementById('attPreviewHideBtn');
  if (!adminActions) return;
  if (canCurrentUserModifyAttachment(att) && att) {
    adminActions.classList.remove('hidden');
    adminActions.classList.add('flex');
    if (hideBtn) {
      const isHidden = !!att.hidden;
      hideBtn.title = isHidden ? 'إظهار للزوار' : 'إخفاء عن الزوار';
      hideBtn.setAttribute('aria-label', hideBtn.title);
      hideBtn.className = isHidden
        ? 'att-action-btn rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/50 flex items-center justify-center transition cursor-pointer'
        : 'att-action-btn rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition cursor-pointer';
      hideBtn.innerHTML = isHidden
        ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>`;
    }
  } else {
    adminActions.classList.add('hidden');
    adminActions.classList.remove('flex');
  }
}

async function previewAttachment(id) {
  const att = attachments.find(a => a.id === id);
  if (!att) return;
  activePreviewAttachmentId = id;

  const rawUrl = (att.driveUrl || '').trim();
  const hasValidExternalUrl = /^https?:\/\//i.test(rawUrl);

  // Student exam attendance logging (runs on every valid exam click)
  if (verifiedStudent && !isAdminMode && !verifiedTeacher) {
    if (att.type === 'exam') {
      await recordExamAttendanceForStudent(att);
      renderAttachmentsView();
    }
  }

  const previewUrl = formatAttachmentEmbedUrl(rawUrl);
  const modal = document.getElementById('attachmentPreviewModal');
  const iframe = document.getElementById('attPreviewIframe');
  const fallbackBox = document.getElementById('attPreviewFallbackBox');
  const externalLink = document.getElementById('attPreviewExternalLink');
  const fallbackHeading = document.getElementById('attFallbackHeading');
  const fallbackDesc = document.getElementById('attFallbackDesc');
  const fallbackOpenBtn = document.getElementById('attFallbackOpenBtn');

  const titleLabel = att.description
    ? `${trText(att.grade)} — ${trText(att.description)} (${trText(att.teacher)})`
    : `${trText(att.grade)} — ${trText(att.teacher)}`;

  document.getElementById('attPreviewTitle').textContent = titleLabel;
  if (externalLink) {
    externalLink.href = hasValidExternalUrl ? rawUrl : '#';
    externalLink.classList.toggle('hidden', !hasValidExternalUrl);
  }

  if (previewUrl && isEmbeddablePreviewUrl(previewUrl)) {
    if (fallbackBox) fallbackBox.classList.add('hidden');
    if (iframe) {
      iframe.classList.remove('hidden');
      iframe.src = previewUrl;
    }
  } else {
    if (iframe) {
      iframe.src = '';
      iframe.classList.add('hidden');
    }
    if (fallbackBox) {
      fallbackBox.classList.remove('hidden');
      if (fallbackHeading) fallbackHeading.textContent = trText(att.description || att.grade);
      if (fallbackDesc) {
        fallbackDesc.textContent = att.fallbackNote
          ? trText(att.fallbackNote)
          : (currentLang === 'en'
              ? 'Click the button below to open this resource in a new window.'
              : 'اضغط على الزر أدناه لفتح هذا المرفق التعليمي في نافذة جديدة.');
      }
      if (fallbackOpenBtn) {
        fallbackOpenBtn.href = hasValidExternalUrl ? rawUrl : '#';
        fallbackOpenBtn.classList.toggle('hidden', !hasValidExternalUrl);
      }
    }
    if (hasValidExternalUrl) {
      try {
        window.open(rawUrl, '_blank', 'noopener,noreferrer');
      } catch (e) {}
    }
  }

  updatePreviewAdminHeaderState(att);
  if (modal) modal.classList.remove('hidden');
}

function editActivePreviewAttachment() {
  if (!activePreviewAttachmentId) return;
  const id = activePreviewAttachmentId;
  closeAttachmentPreview();
  editAttachment(id);
}

function toggleActivePreviewAttachmentHidden() {
  if (!activePreviewAttachmentId) return;
  toggleAttachmentHidden(activePreviewAttachmentId);
  const att = attachments.find(a => a.id === activePreviewAttachmentId);
  updatePreviewAdminHeaderState(att);
}

function deleteActivePreviewAttachment() {
  if (!activePreviewAttachmentId) return;
  const id = activePreviewAttachmentId;
  const att = attachments.find(a => a.id === id);
  if (!att || !canCurrentUserModifyAttachment(att)) return;
  openCustomConfirmModal({
    mode: 'delete',
    title: 'تأكيد حذف المرفق الدراسي',
    message: `هل أنت متأكد من حذف "${att.description || att.grade}"؟`,
    subMessage: 'سيتم إغلاق المعاينة وحذف هذا المرفق نهائياً.',
    onConfirm: async () => {
      closeAttachmentPreview();
      if (document.getElementById('attEditId').value === id) {
        cancelAttachmentEdit();
      }
      attachments = attachments.filter(a => a.id !== id);
      saveData();
      await fsDeleteDoc('attachments', id);
      populateAttachmentFilters();
      renderAttachmentsView();
      renderStats();
      showToast(currentLang === 'en' ? 'Attachment removed' : 'تم حذف المرفق');
    }
  });
}

function closeAttachmentPreview() {
  activePreviewAttachmentId = null;
  const modal = document.getElementById('attachmentPreviewModal');
  const iframe = document.getElementById('attPreviewIframe');
  if (iframe) iframe.src = '';
  if (modal) modal.classList.add('hidden');
}

