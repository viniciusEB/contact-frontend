import { Component, OnInit } from '@angular/core';
import { Group } from '../../models/group';
import { GroupService } from '../../services/group';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-group-form',
  templateUrl: './group-form.html',
   standalone: false,
  styleUrls: ['./group-form.css']
})
export class GroupForm implements OnInit {

  group: Group = {
    id: 0,
    name: '',
    description: ''
  };

  constructor(
    private groupService: GroupService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.groupService.getById(Number(id)).subscribe(data => {
        this.group = data;
      });
    }
  }

  save(): void {
    if (this.group.id === 0) {

      this.groupService.create(this.group).subscribe(() => {
        this.router.navigate(['/groups']);
      });

    } else {
   
      this.groupService.update(this.group.id, this.group).subscribe(() => {
        this.router.navigate(['/groups']);
      });
    }
  }
}
