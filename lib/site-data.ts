import homePageContent from "@/app/data/home-page-content.json";
import aboutPageContent from "@/app/data/about-page-content.json";
import courseCatalog from "@/app/data/courses.json";
import trainingPrograms from "@/app/data/training-programs.json";

export type HomePageContent = typeof homePageContent;
export type AboutPageContent = typeof aboutPageContent;
export type Course = (typeof courseCatalog)[number];
export type TrainingProgram = (typeof trainingPrograms)[number];

export const fallbackAboutPageContent = aboutPageContent;
export const fallbackHomePageContent = homePageContent;
export const fallbackCourseCatalog = courseCatalog;
export const fallbackTrainingPrograms = trainingPrograms;
