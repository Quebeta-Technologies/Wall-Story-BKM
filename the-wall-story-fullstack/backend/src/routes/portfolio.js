const router = require('express').Router();
const ctrl = require('../controllers/portfolioController');

router.get('/',      ctrl.getPortfolio);
router.get('/:id',   ctrl.getPortfolioItem);
router.post('/',     ctrl.createPortfolioItem);
router.put('/:id',   ctrl.updatePortfolioItem);
router.delete('/:id',ctrl.deletePortfolioItem);

module.exports = router;
