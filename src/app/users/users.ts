import { CommonModule } from '@angular/common';
import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../dto/User';
import { UserService } from '../services/user.service';
import { NotificationService } from '../services/notification.service';
import { NgbModal, NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { ModalBase } from '../components/modal-base/modal-base';


@Component({
  selector: 'app-users',
  imports: [CommonModule, FormsModule, NgbCarouselModule],
  standalone: true,
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users implements OnInit {
  users: User[] = [];
  newUser: User = new User();
  updUser: User = new User();
  delUser: User = new User();
  modalRef: any;
  isProcessing: boolean = false;


  constructor(
    private userService: UserService,
    private notification: NotificationService,
    private modalService: NgbModal
  ) { }

  ngOnInit() {
    this.loadUsers();
  }
  // Usamos ViewChild para acceder a las plantillas de los modales
  @ViewChild('formTemplate') formTemplate!: TemplateRef<any>;

  loadUsers() {
    this.userService.listUsers().subscribe({
      next: (data) => this.users = data,
      error: (error) => console.error('Error al cargar datos de usuarios:', error)
    })
  }

  openModalData(user: User, template: TemplateRef<any>, templateButton: TemplateRef<any>, title: string): void {
    this.modalRef = this.modalService.open(ModalBase, {
      size: 'lg',
      centered: false
    });

    // Asignar propiedades DESPUÉS de crear la referencia 
    this.modalRef.componentInstance.title = title;
    this.modalRef.componentInstance.contentTemplate = template;
    this.modalRef.componentInstance.contentButton = templateButton;
    this.updUser = { ...user }; // Clonar el usuario para evitar modificaciones directas
  }



  openModalRegistro(template: TemplateRef<any>, templateButton: TemplateRef<any>, title: string): void {
    this.modalRef = this.modalService.open(ModalBase, {
      size: 'lg',
      centered: false
    });

    // Asignar propiedades DESPUÉS de crear la referencia 
    this.modalRef.componentInstance.title = title;
    this.modalRef.componentInstance.contentTemplate = template;
    this.modalRef.componentInstance.contentButton = templateButton;
  }

  saveUser(modalRef?: any) {
    if (this.isProcessing) {
      return;
    }
    this.isProcessing = true;
    this.userService.createUser(this.newUser).subscribe({
      next: (data) => {
        this.loadUsers(); // Recargar la lista de usuarios
        this.newUser = new User('', '', '', '', ''); // Reset form
        //this.notification.showSuccess('Usuario creado exitosamente');
        this.notification.showCustomNotification('success', 'Usuario creado exitosamente');
        this.modalRef.dismiss();
        this.isProcessing = false;
      },
      error: (error) => {
        //this.notification.showError(error.message);
        this.notification.showCustomNotification('error', error.message);
        this.isProcessing = false;
      }
    });
  }

  openModalEdita(user: User, template: TemplateRef<any>, templateButton: TemplateRef<any>, title: string): void {
    this.modalRef = this.modalService.open(ModalBase, {
      size: 'lg',
      centered: false
    });

    // Asignar propiedades DESPUÉS de crear la referencia 
    this.modalRef.componentInstance.title = title;
    this.modalRef.componentInstance.contentTemplate = template;
    this.modalRef.componentInstance.contentButton = templateButton;
    this.updUser = { ...user }; // Clonar el usuario para evitar modificaciones directas
  }

  updateUser(modalRef?: any) {
    if (this.isProcessing) {
      return;
    }
    this.isProcessing = true;
    this.userService.updateUser(this.updUser).subscribe({
      next: (data) => {
        this.loadUsers(); // Recargar la lista de usuarios
        //this.notification.showSuccess('Usuario creado exitosamente');
        this.notification.showCustomNotification('success', 'Usuario actualizado exitosamente');
        this.modalRef.dismiss();
        this.isProcessing = false;
      },
      error: (error) => {
        //this.notification.showError(error.message);
        this.notification.showCustomNotification('error', error.message);
        this.isProcessing = false;
      }
    });
  }

  openModalElimina(user: User, template: TemplateRef<any>, templateButton: TemplateRef<any>, title: string): void {
    this.modalRef = this.modalService.open(ModalBase, {
      size: '',
      centered: true
    });

    // Asignar propiedades DESPUÉS de crear la referencia 
    this.modalRef.componentInstance.title = title;
    this.modalRef.componentInstance.contentTemplate = template;
    this.modalRef.componentInstance.contentButton = templateButton;
    this.delUser = { ...user }; // Clonar el usuario para evitar modificaciones directas
  }

  deleteUser(modalRef?: any) {
    if (this.isProcessing) {
      return;
    }
    this.isProcessing = true;
    this.userService.deleteUser(this.delUser).subscribe({
      next: (data) => {
        this.loadUsers(); // Recargar la lista de usuarios
        //this.notification.showSuccess('Usuario creado exitosamente');
        this.notification.showCustomNotification('success', 'Usuario eliminado exitosamente');
        this.modalRef.dismiss();
        this.isProcessing = false;
      },
      error: (error) => {
        //this.notification.showError(error.message);
        this.notification.showCustomNotification('error', error.message);
        this.isProcessing = false;
      }
    });
  }




}
