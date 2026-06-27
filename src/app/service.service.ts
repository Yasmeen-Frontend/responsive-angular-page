import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  array:any=[]
  search=""

  dataList=[
    {number:"1",name:"apple",color:"red"},
    {number:"2",name:"banana",color:"yellow"},
    {number:"3",name:"orange",color:"orange"},
    {number:"4",name:"apple",color:"red"},
    {number:"5",name:"apple",color:"red"},
    {number:"6",name:"apple",color:"red"},
    {number:"7",name:"banana",color:"yellow"},
    {number:"8",name:"orange",color:"orange"},
    {number:"9",name:"apple",color:"red"},
    {number:"10",name:"apple",color:"red"},
    {number:"11",name:"apple",color:"red"},
    {number:"12",name:"banana",color:"yellow"},
    {number:"13",name:"orange",color:"orange"},
    {number:"14",name:"apple",color:"red"},
    {number:"15",name:"apple",color:"red"},
    {number:"16",name:"apple",color:"red"},
    {number:"17",name:"banana",color:"yellow"},
    {number:"18",name:"orange",color:"orange"},
    {number:"19",name:"apple",color:"red"},
    {number:"20",name:"apple",color:"red"},
    {number:"21",name:"apple",color:"red"},
    {number:"22",name:"banana",color:"yellow"},
    {number:"23",name:"orange",color:"orange"},
    {number:"24",name:"apple",color:"red"},
    {number:"25",name:"apple",color:"red"},
    {number:"26",name:"Apple",color:"red"},
  ]

  constructor() { }


searchData(First:number,Last:number, search:string){
  let avg=Last-First
  this.array=this.dataList.filter(
    x=>x.name.toLowerCase().includes(search)||x.color.toLowerCase().includes(search));
console.log("this.array",this.array);

      if(First<=0 || Last<=0){
    First=0
     if(this.array.length<10){Last=this.array.length}
     else Last=10
  }
if (First>=this.array.length || Last>=this.array.length){
  Last=this.array.length
   if(this.array.length-10<0){First=0}
   else First=this.array.length-10

}

// if(First<0 ){
// First=0
// }

// if(Last<=0&&this.array.length<10){
//   Last=this.array.length
// }
// else if(Last<=0){Last=10}

// if(Last>=this.array.length){
//   Last=this.array.length
// }

// if(First>=this.array.length&&this.array.length-10<0){
//   First=0
// }
// else if(First>=this.array.length){First=this.array.length-10}

// if(First<0 ){
//   First=0
//   }

//   if(Last<=0&&this.array.length<avg){
//     Last=this.array.length
//   }
//   else if(Last<=0){Last=avg}

//   if(Last>=this.array.length){
//     Last=this.array.length
//   }

//   if(First>=this.array.length&&this.array.length-avg<0){
//     First=0
//   }
//   else if(First>=this.array.length){First=this.array.length-avg}

    return { length : this.array.length , array : this.array.slice(First,Last),First ,Last}
}}
