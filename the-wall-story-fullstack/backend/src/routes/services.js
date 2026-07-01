const router = require('express').Router();
const ctrl = require('../controllers/servicesController');

router.get('/',      ctrl.getServices);
router.get('/:id',   ctrl.getService);
router.post('/',     ctrl.createService);
router.put('/:id',   ctrl.updateService);
router.delete('/:id',ctrl.deleteService);

module.exports = router;
