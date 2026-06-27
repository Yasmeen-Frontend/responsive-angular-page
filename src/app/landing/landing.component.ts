import { Component , OnInit ,HostListener} from '@angular/core';
import { ViewportScroller } from '@angular/common';



@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent implements OnInit{
  isDesktop: boolean = true;

  ngOnInit() {
    this.checkScreenSize();

      // Initialize the offcanvas


  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.checkScreenSize();
  }

  constructor(private viewportScroller: ViewportScroller) {}
  public onClick(elementId: string): void {
    this.viewportScroller.scrollToAnchor(elementId);
}



  checkScreenSize() {
    this.isDesktop = window.innerWidth > 820; // Adjust this breakpoint as needed
  }
}
