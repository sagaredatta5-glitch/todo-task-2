import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../model/todo';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-dashbord',
  templateUrl: './todo-dashbord.component.html',
  styleUrls: ['./todo-dashbord.component.scss']
})
export class TodoDashbordComponent implements OnInit {

editobj!:Itodo

todoArr:Array<Itodo> = [
  {
    todoItem:'Datta',
    todoId:'12'
  },
   {
    todoItem:'Omkar',
    todoId:'13'
  },
   {
    todoItem:'Ajay',
    todoId:'14'
  }
]

  constructor(private _snackbar:SnackbarService) { }

  ngOnInit(): void {
  }

  onaddtodo(todoobj:Itodo){
    this.todoArr.push(todoobj)
    this._snackbar.opensnackbar(`Todo Added Successfully!!!`)
  }

  onremove(id:string){
let getindex = this.todoArr.findIndex(t=>(t.todoId===id))
this.todoArr.splice(getindex,1)
this._snackbar.opensnackbar(`Todo Remover Successfully!!!`)

  }

  onedittodo(etodo:Itodo){
this.editobj=etodo
  }

  onupdate(utodo:Itodo){
let getindex = this.todoArr.findIndex(t=>(t.todoId===utodo.todoId))
this.todoArr[getindex]=utodo
    this._snackbar.opensnackbar(`Todo Updated Successfully!!!`)

  }

}
