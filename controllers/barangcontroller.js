const Barang = require('../models/barangmodel');

exports.index = async (req, res) => {
    try {
        const barang = await Barang.getAll();

        res.render('barang/index', {
            title: 'Warung ID - Data Barang',
            barang,
            success: req.query.success || ''
        });
    } catch (error) {
        console.error('ERROR GET BARANG:', error);
        res.status(500).render('error', {
            title: 'Kesalahan Sistem',
            message: error.message || 'Tidak dapat mengambil data barang.'
        });
    }
};

exports.tambahForm = (req, res) => {
    res.render('barang/tambah', {
        title: 'Warung ID - Tambah Barang'
    });
};

exports.tambah = async (req, res) => {
    try {
        await Barang.create(req.body);
        res.redirect('/barang?success=tambah');
    } catch (error) {
        console.error('ERROR TAMBAH:', error);
        res.status(500).render('error', {
            title: 'Gagal Menambah Barang',
            message: error.message || 'Data barang gagal disimpan.'
        });
    }
};

exports.editForm = async (req, res) => {
    try {
        const barang = await Barang.getById(req.params.id);

        if (!barang) {
            return res.status(404).render('error', {
                title: 'Data Tidak Ditemukan',
                message: 'Barang yang dicari tidak ditemukan.'
            });
        }

        res.render('barang/edit', {
            title: 'Warung ID - Edit Barang',
            barang
        });
    } catch (error) {
        console.error('ERROR EDIT:', error);
        res.status(500).render('error', {
            title: 'Gagal Membuka Data',
            message: error.message || 'Tidak dapat membuka data barang.'
        });
    }
};

exports.update = async (req, res) => {
    try {
        await Barang.update(req.params.id, req.body);
        res.redirect('/barang?success=edit');
    } catch (error) {
        console.error('ERROR UPDATE:', error);
        res.status(500).render('error', {
            title: 'Gagal Mengubah Barang',
            message: error.message || 'Perubahan data gagal disimpan.'
        });
    }
};

exports.hapus = async (req, res) => {
    try {
        await Barang.delete(req.params.id);
        res.redirect('/barang?success=hapus');
    } catch (error) {
        console.error('ERROR HAPUS:', error);
        res.status(500).render('error', {
            title: 'Gagal Menghapus Barang',
            message: error.message || 'Barang gagal dihapus.'
        });
    }
};
