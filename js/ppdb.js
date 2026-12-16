/* ==========================================================================
   KB - TKIT Ulul Albab | PPDB Form Validation & WhatsApp Message Generator
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('ppdb-form');
    const copyBtn = document.getElementById('btn-copy-format');
    if (!form || !window.SCHOOL_DATA) return;

    const requiredFields = [
      { id: 'nama_lengkap', label: 'Nama Lengkap Calon Siswa' },
      { id: 'nama_panggilan', label: 'Nama Panggilan' },
      { id: 'program_kelas', label: 'Pilihan Program Kelas' },
      { id: 'jenis_kelamin', label: 'Jenis Kelamin' },
      { id: 'tempat_lahir', label: 'Tempat Lahir' },
      { id: 'tanggal_lahir', label: 'Tanggal Lahir' },
      { id: 'nama_ortu', label: 'Nama Orang Tua / Wali' },
      { id: 'wa_ortu', label: 'Nomor WhatsApp Orang Tua' },
      { id: 'alamat', label: 'Alamat Singkat' }
    ];

    function setFieldError(input, message) {
      const group = input.closest('.form-group');
      const errEl = group ? group.querySelector('.form-error') : null;
      if (message) {
        input.classList.add('is-invalid');
        if (errEl) errEl.textContent = message;
      } else {
        input.classList.remove('is-invalid');
        if (errEl) errEl.textContent = '';
      }
    }

    function validateForm() {
      let valid = true;
      let firstInvalid = null;

      requiredFields.forEach(function (field) {
        const el = document.getElementById(field.id);
        if (!el) return;
        const val = el.value.trim();

        if (!val) {
          setFieldError(el, field.label + ' wajib diisi.');
          valid = false;
          if (!firstInvalid) firstInvalid = el;
        } else if (field.id === 'wa_ortu' && val.replace(/\D/g, '').length < 9) {
          setFieldError(el, 'Masukkan nomor WhatsApp yang valid (minimal 9 digit).');
          valid = false;
          if (!firstInvalid) firstInvalid = el;
        } else {
          setFieldError(el, '');
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
      }
      return valid;
    }

    function formatIndonesianDate(isoDate) {
      if (!isoDate) return '-';
      const months = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      const parts = isoDate.split('-');
      if (parts.length !== 3) return isoDate;
      const monthIndex = parseInt(parts[1], 10) - 1;
      return parseInt(parts[2], 10) + ' ' + (months[monthIndex] || parts[1]) + ' ' + parts[0];
    }

    function buildRegistrationMessage() {
      const v = function (id) {
        const el = document.getElementById(id);
        return el ? el.value.trim() : '';
      };

      const notes = v('catatan') || 'Mohon informasi rincian biaya dan jadwal kunjungan sekolah.';
      const year = window.SCHOOL_DATA.ppdb.academicYear;

      return [
        "Assalamu'alaikum Wr. Wb.",
        'Halo Admin PPDB *' + window.SCHOOL_DATA.identity.shortName + '*,',
        'Saya ingin mendaftarkan putra/putri kami untuk *PPDB Tahun Ajaran ' + year + '* (Program Reguler / Non-Fullday) dengan data berikut:',
        '',
        '*DATA CALON PESERTA DIDIK*',
        '• Nama Lengkap : ' + v('nama_lengkap'),
        '• Nama Panggilan : ' + v('nama_panggilan'),
        '• Program Kelas : ' + v('program_kelas'),
        '• Jenis Kelamin : ' + v('jenis_kelamin'),
        '• Tempat, Tgl Lahir : ' + v('tempat_lahir') + ', ' + formatIndonesianDate(v('tanggal_lahir')),
        '',
        '*DATA ORANG TUA / WALI*',
        '• Nama Orang Tua : ' + v('nama_ortu'),
        '• No. WhatsApp : ' + v('wa_ortu'),
        '• Alamat : ' + v('alamat'),
        '• Catatan : ' + notes,
        '',
        "Mohon arahan untuk langkah selanjutnya. Jazakumullahu khairan katsiran. Wassalamu'alaikum Wr. Wb."
      ].join('\n');
    }

    // Clear error on input
    requiredFields.forEach(function (field) {
      const el = document.getElementById(field.id);
      if (!el) return;
      el.addEventListener('input', function () {
        if (el.value.trim()) setFieldError(el, '');
      });
      el.addEventListener('change', function () {
        if (el.value.trim()) setFieldError(el, '');
      });
    });

    // Submit -> Open WhatsApp
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm()) {
        window.showToast('Mohon lengkapi kolom wajib terlebih dahulu.');
        return;
      }

      const message = buildRegistrationMessage();
      const waUrl = window.buildWaUrl(message);
      window.showToast('Membuka WhatsApp Admin PPDB...');
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });

    // Copy Formatted Text
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!validateForm()) {
          window.showToast('Lengkapi data wajib dulu sebelum menyalin format.');
          return;
        }
        const message = buildRegistrationMessage();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(message).then(function () {
            window.showToast('Format pendaftaran berhasil disalin ke clipboard!');
          });
        } else {
          const ta = document.createElement('textarea');
          ta.value = message;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          window.showToast('Format pendaftaran berhasil disalin!');
        }
      });
    }
  });
})();
