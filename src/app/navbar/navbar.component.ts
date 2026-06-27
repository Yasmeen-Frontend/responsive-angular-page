import { Component } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { Router } from '@angular/router';
// import { Menu } from './types/menu';
// const logo = require('./New Text Document.svg').default as string;

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  public activeTab:any;
  // logo = logo;
  visible = false;

  toggleCollapse(): void {
    this.visible = !this.visible;
  }

  constructor(private viewportScroller: ViewportScroller,
    private router:Router) {}
  public onClick(elementId: string): void {
    this.viewportScroller.scrollToAnchor(elementId);
}


}


