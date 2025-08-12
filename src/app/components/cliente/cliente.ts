import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Cliente } from '../../model/cliente.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { ClienteService } from '../../services/cliente';
import Swal from 'sweetalert2';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-cliente',
  standalone: false,
  templateUrl: './cliente.html',
  styleUrl: './cliente.css',
})
export class ClienteComponent implements OnInit {
  clientes: Cliente[] = [];
  cliente: Cliente = {} as Cliente;
  edit: boolean = false;
  idEdit: number | null = null;

  dataSource!: MatTableDataSource<Cliente>;
  headerCol: String[] = [
    'idCliente',
    'identification',
    'name',
    'lastName',
    'address',
    'phone',
    'email',
    'actions'
  ];

  @ViewChild('clienteContainer') clienteContainer!: ElementRef;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.findAll();
  }

  findAll(): void {
    this.clienteService.findAll().subscribe((data) => {
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  save(): void {
    this.clienteService.save(this.cliente).subscribe(() => {
      this.cliente = {} as Cliente;
      this.findAll();
    });
  }

  update(): void {
    if (this.idEdit !== null) {
      this.clienteService.update(this.idEdit, this.cliente).subscribe(() => {
        this.cliente = {} as Cliente;
        this.edit = false;
        this.idEdit = null;
        this.findAll();
      });
    }
  }

  delete(): void {
    /*
    const confirm = window.confirm('Are you sure?');
    if (confirm) {
      this.clienteService.delete(this.cliente.idCliente).subscribe(() => {});
    }
    */
    Swal.fire({
      title: 'Are you sure do you want to delete?',
      text: `This can't be undone`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
    }).then((result) => {
      if (result.isConfirmed) {
        this.clienteService.delete(this.cliente.idCliente).subscribe(() => {
          this.findAll();
          this.cliente = {} as Cliente;
          Swal.fire('Deleted', 'Cliente deleted', 'success');
        });
      } else {
        this.cliente = {} as Cliente;
      }
    });
  }

  /**
   * WEB INTERACTION
   */

  editCliente(cliente: Cliente): void {
    this.cliente = { ...cliente };
    this.idEdit = cliente.idCliente;
    this.edit = true;

    setTimeout(() => {
      this.clienteContainer.nativeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 100);
  }

  editClienteCancel(form: NgForm): void {
    this.cliente = {} as Cliente;
    this.idEdit = null;
    this.edit = false;
    form.resetForm();
  }

  execSave(form: NgForm): void {
    if (this.edit && this.idEdit !== null) {
      this.update();
      form.resetForm();
    } else {
      this.save();
      form.resetForm();
    }
  }

  findCliente(event: Event) {
    const filtro = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filtro.trim().toLowerCase();
  }
}
