import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../model/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit,OnChanges {

@ViewChild('todoform') todoform!:NgForm

@Output() emitaddtodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
@Output() emitupdatetodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()


@Input()gettodoobj!:Itodo
isineditmode:boolean=false

  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
if(changes['gettodoobj'].currentValue){
 this.todoform.form.patchValue(this.gettodoobj),
 this.isineditmode=true

}
  }

  ngOnInit(): void {
  }

  onaddtodo(){
if(this.todoform.valid){
  let todoobj:Itodo={
    ...this.todoform.value,
    todoId:Date.now().toString()
  }
this.emitaddtodo.emit(todoobj)

}
  }

  onupdate(){
    if(this.todoform.valid){
      let newtodo:Itodo={
        ...this.todoform.form.value,
        todoId:this.gettodoobj.todoId
      }
      this.emitupdatetodo.emit(newtodo)
      this.todoform.reset()
      this.isineditmode=false
    }
  }

}
