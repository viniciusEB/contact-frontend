import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ContactService } from '../../services/contact';
import { GroupService } from '../../services/group';
import { Contact } from '../../models/contact';
import { Group } from '../../models/group';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.html',
  styleUrls: ['./contact-form.css'],
  standalone: false
})
export class ContactForm implements OnInit {

  contact: Contact = {
    id: 0,
    name: '',
    email: '',
    phone: '',
    address: '',
    birthday: '',
    notes: '',
    group: {
      id: 0,
      name: '',
      description: ''
    }
  };


  groups: Group[] = [];

  constructor(
    private contactService: ContactService,
    private groupService: GroupService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadGroups();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.contactService.getById(Number(id)).subscribe(data => {
        this.contact = {
          id: data.id,
          name: data.name,
          email: data.email,
          phone: data.phone,
          address: data.address,
          birthday: data.birthday,
          notes: data.notes,
          group: {
            id: data.group.id,
            name: data.group.name,
            description: data.group.description
          }
        };

      });
    }
  }

  loadGroups() {
    this.groupService.getAll().subscribe(data => {
      this.groups = data;
    });
  }

  save() {
    if (this.contact.id === 0) {
      this.contactService.create(this.contact).subscribe(() => {
        this.router.navigate(['/contacts']);
      });
    } else {
      this.contactService.update(this.contact.id, this.contact).subscribe(() => {
        this.router.navigate(['/contacts']);
      });
    }
  }

  formatPhone() {
  
  this.contact.phone = this.contact.phone.replace(/\D/g, '');


  if (this.contact.phone.length > 11) {
    this.contact.phone = this.contact.phone.slice(0, 11);
  }
}

}
