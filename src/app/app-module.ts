import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';


import { AppRoutingModule } from './app-routing-module';


import { App } from './app';


import { Navbar } from './components/navbar/navbar';
import { Home } from './components/home/home';


import { ContactList } from './contacts/contact-list/contact-list';
import { ContactForm } from './contacts/contact-form/contact-form';


import { GroupListComponent } from './groups/group-list/group-list';
import { GroupForm } from './groups/group-form/group-form';

@NgModule({
  declarations: [
    App,
    Navbar,
    Home,
    ContactList,
    ContactForm,
    GroupListComponent,
    GroupForm
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    RouterModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule {}
