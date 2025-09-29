import express from 'express';
import {getBookCategories,createBookCategory,updateBookCategory,deleteBookCategory} from '../../Controller/aboutUs/bookcategory.controller.js'
import {getAllServices,getServiceById,createService,updateService,deleteService}from '../../Controller/aboutUs/service.controller.js';
import {getStats,getStat,createStat,updateStat,deleteStat} from '../../Controller/aboutUs/stat.controller.js';
import { bookCategoryValidator, serviceValidator, statValidator,aboutHeadingValidator,aboutStoryValidator,readingBenefitValidator} from '../../Middleware/Validators/aboutsUs.validators.js'
import {
  createAboutHeading, getAboutHeadings, getAboutHeading, updateAboutHeading, deleteAboutHeading,
} from '../../Controller/aboutUs/heading.controller.js';
import{
  createAboutStory, getAboutStories,getAboutStory, updateAboutStory, deleteAboutStory,
} from '../../Controller/aboutUs/ourStory.controller.js';
import {
  createReadingBenefit,getReadingBenefits,getReadingBenefit,updateReadingBenefit, deleteReadingBenefit} from '../../Controller/aboutUs/readingBenefit.controller.js';




// Create the router instance
const aboutRouter = express.Router();

//  Book Categories 
aboutRouter.get('/categories', getBookCategories);
aboutRouter.get('/categories/:id', getBookCategories);
aboutRouter.post('/categories',bookCategoryValidator, createBookCategory);
aboutRouter.put('/categories/:id',bookCategoryValidator, updateBookCategory);
aboutRouter.delete('/categories/:id', deleteBookCategory);

//  Services 
aboutRouter.get('/services', getAllServices);
aboutRouter.get('/services/:id', getServiceById);
aboutRouter.post('/services', serviceValidator, createService);
aboutRouter.put('/services/:id', serviceValidator, updateService);
aboutRouter.delete('/services/:id', deleteService);

//  Stats

aboutRouter.get('/stats', getStats);
aboutRouter.get('/stats/:id', getStat);
aboutRouter.post('/stats', statValidator, createStat);
aboutRouter.put('/stats/:id', statValidator, updateStat);
aboutRouter.delete('/stats/:id', deleteStat);

//  About Headings

aboutRouter.get('/headings', getAboutHeadings);
aboutRouter.get('/headings/:id', getAboutHeading);
aboutRouter.post('/headings', aboutHeadingValidator, createAboutHeading);
aboutRouter.put('/headings/:id', aboutHeadingValidator, updateAboutHeading);
aboutRouter.delete('/headings/:id', deleteAboutHeading);
// our story
aboutRouter.get('/stories', getAboutStories);
aboutRouter.get('/stories/:id', getAboutStory);
aboutRouter.post('/stories', aboutStoryValidator, createAboutStory); 
aboutRouter.put('/stories/:id', aboutStoryValidator, updateAboutStory);
aboutRouter.delete('/stories/:id', deleteAboutStory);

// reading benefits
aboutRouter.get('/reading-benefits', getReadingBenefits);
aboutRouter.get('/reading-benefits/:id', getReadingBenefit);
aboutRouter.post('/reading-benefits', readingBenefitValidator, createReadingBenefit);
aboutRouter.put('/reading-benefits/:id', readingBenefitValidator, updateReadingBenefit);
aboutRouter.delete('/reading-benefits/:id', deleteReadingBenefit);



export { aboutRouter };
