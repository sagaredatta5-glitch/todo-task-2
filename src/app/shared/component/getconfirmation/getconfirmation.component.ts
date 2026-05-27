import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-getconfirmation',
  templateUrl: './getconfirmation.component.html',
  styleUrls: ['./getconfirmation.component.scss']
})
export class GetconfirmationComponent implements OnInit {
getdata:string
  constructor(private _matdilog:MatDialogRef<GetconfirmationComponent>,
    @Inject(MAT_DIALOG_DATA) msg:string
  ) {this.getdata=msg }

  ngOnInit(): void {
  }

  onclick(flag:boolean){
this._matdilog.close(flag)
  }

}
