import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserComponent } from './user/user.component';
import { MainComponent } from './main/main.component';
import { LandingComponent } from './landing/landing.component';
// imports: [RouterModule.forRoot(routes, { anchorScrolling: 'enabled'})]
const routes: Routes = [
  // {path:"**",  component: MainComponent},
  {path:"main",  component: MainComponent},
  {path:"users",component: UserComponent},
  {path:"landing",component: LandingComponent},


  {path:"**",  component: MainComponent},

];

@NgModule({
  imports: [RouterModule.forRoot(routes, {anchorScrolling: 'enabled'}) ],
  exports: [RouterModule]
})
export class AppRoutingModule {

}
