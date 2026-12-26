export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { nama, kritikan } = req.body || {};
    const cleanNama = String(nama || '').trim();
    const cleanKritikan = String(kritikan || '').trim();
    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

    if (!cleanNama || !cleanKritikan) {
      return res.status(400).json({ error: 'Nama dan kritikan wajib diisi.' });
    }

    if (!accessKey) {
      return res.status(500).json({ error: 'WEB3FORMS_ACCESS_KEY belum diatur di Vercel.' });
    }

    const message = `Haloo! Ada notifikasi nih\nNama: "${cleanNama}"\nKritikan:\n"${cleanKritikan}"`;

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Notifikasi Kritik & Saran - ${cleanNama}`,
        from_name: cleanNama,
        message
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.success) {
      return res.status(502).json({ error: data.message || 'Gagal mengirim email via Web3Forms.' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: 'Terjadi kesalahan pada server.' });
  }
}
