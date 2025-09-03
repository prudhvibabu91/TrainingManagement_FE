import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Manager } from './manager';

const routes: Routes = [{ path: '', component: Manager }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ManagerRoutingModule { }
