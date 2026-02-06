import {
  Directive,
  ElementRef,
  HostBinding,
  HostListener,
} from '@angular/core';

@Directive({
  selector: '[appDropdown]',
})
export class DropdownDirective {
  @HostBinding('class.open') isOpen = false;
  @HostListener('click') toggleOpen() {
    // this.isOpen = this.elRef.nativeElement.contains(event.target)
    //   ? !this.isOpen
    //   : false;
    this.isOpen = !this.isOpen;
    console.log('DropdownDirective: toggleOpen called, isOpen:', this.isOpen);
  }

  //constructor(private elRef: ElementRef) {}
}
