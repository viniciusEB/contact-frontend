import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


import { Home } from './components/home/home';


import { ContactList } from './contacts/contact-list/contact-list';
import { ContactForm } from './contacts/contact-form/contact-form';


import { GroupListComponent } from './groups/group-list/group-list';
import { GroupForm } from './groups/group-form/group-form';

const routes: Routes = [
  { path: '', component: Home },

 
  { path: 'contacts', component: ContactList },
  { path: 'contacts/new', component: ContactForm },
  { path: 'contacts/edit/:id', component: ContactForm },

 
  { path: 'groups', component: GroupListComponent },
  { path: 'groups/new', component: GroupForm },
  { path: 'groups/edit/:id', component: GroupForm },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
