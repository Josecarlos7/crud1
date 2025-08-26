import { ApplicationRef, Injectable, Injector, TemplateRef, Type } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModalBase } from '../components/modal-base/modal-base';

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  constructor(
    private ngbModal: NgbModal,
    private applicationRef: ApplicationRef,
    private injector: Injector
  ) { }

}
