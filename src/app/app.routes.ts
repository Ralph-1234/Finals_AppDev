import { Routes } from '@angular/router';
import { First } from './first/first';
import { Mid } from './mid/mid';
import { Final } from './final/final';
import { Exams } from './exams/exams';

export const routes: Routes = [
    {path:"First",component: First},
    {path:"Mid",component: Mid},
    {path:"Final",component: Final},
    {path:"Exams",component: Exams}
];
