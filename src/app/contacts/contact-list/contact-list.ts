import { Component, OnInit } from '@angular/core';
import { ContactService } from '../../services/contact';
import { Contact } from '../../models/contact';

@Component({
  selector: 'app-contact-list',
  templateUrl: './contact-list.html',
  standalone: false,
  styleUrls: ['./contact-list.css']
})
export class ContactList implements OnInit {

  contacts: Contact[] = [];

  searchTerm: string = '';


  constructor(private service: ContactService) {}

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts() {
    this.service.getAll().subscribe(data => {
      this.contacts = data;
    });
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => {
      this.loadContacts();
    });
  }

  filteredContacts() {
  if (!this.searchTerm) return this.contacts;

  const term = this.searchTerm.toLowerCase();

  return this.contacts.filter(c =>
    c.name.toLowerCase().includes(term) ||
    c.email.toLowerCase().includes(term) ||
    c.phone.toLowerCase().includes(term)
  );
}

}
