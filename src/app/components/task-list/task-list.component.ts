import { Component, OnInit } from '@angular/core';
import { ITask } from 'src/app/models/interfaces/Task.interface';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent implements OnInit {

  //TODO: Reformular como una lista de tareas
  tASK1:ITask={
    title
  }

  constructor() { }

  ngOnInit(): void {
  }

}
