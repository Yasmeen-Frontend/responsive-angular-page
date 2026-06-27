import { Component } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { Router } from '@angular/router';
// import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

@Component({
  selector: 'app-nav-big',
  templateUrl: './nav-big.component.html',
  styleUrls: ['./nav-big.component.css']
})
export class NavBigComponent {
  public activeTab:any;
  // logo = logo;
  constructor(private viewportScroller: ViewportScroller,
    private router:Router) {}
  public onClick(elementId: string): void {
    this.viewportScroller.scrollToAnchor(elementId);
}
}
