import { Component, OnInit } from '@angular/core';
import { GroupService } from '../../services/group';
import { Group } from '../../models/group';

@Component({
  selector: 'app-group-list',
  templateUrl: './group-list.html',
  standalone  : false,
})
export class GroupListComponent implements OnInit {

  groups: Group[] = [];

  constructor(private service: GroupService) {}

  ngOnInit(): void {
    this.loadGroups();
  }

  loadGroups() {
    this.service.getAll().subscribe(data => {
      this.groups = data;
    });
  }
  delete(id: number) {
  this.service.delete(id).subscribe(() => {
    this.loadGroups();
  });
}
}
