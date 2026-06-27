import { Component ,OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { ServiceService } from '../service.service';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css']
})
export class MainComponent implements OnInit{
first:number=0
last:number=0
Length:number=0
searchData=""
newArray:any=[]
x:number=0
totoalLength:Number = 0;
total=0
Previous=""
next=""
temp:any
constructor(private router:Router,
            private serviceService:ServiceService)
            {}

ngOnInit(){
this.first=0
this.last=10
this.getdatasearch(this.searchData)
// this.total=this.serviceService.dataList.length
}

Next(){
  this.first=this.last
  this.last=this.last+10

this.getdatasearch(this.searchData)

}


previous(){
    this.last=this.first
    this.first=this.first-10

  this.getdatasearch(this.searchData)
}

getdatasearch(SearchData:string){
  let temp =this.serviceService.searchData(this.first,this.last,SearchData)
  console.log("temp",temp);

  this.Length=temp.length

this.newArray=temp.array
this.first=temp.First
this.last=temp.Last

}


}
