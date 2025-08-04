import { Component, Input, OnInit, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { Order } from '../../../Models/Order.model';
import { OrderService } from '../../../Service/order.service';
import { TrackModel } from '../../../Models/Track.model';
import { NodeService } from '../../../Service/node.service';
import { Book } from '../../../Models/Book.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NodeSummaryDto } from '../../../Models/NodeSummaryDto.model';
import { BookService } from '../../../Service/book.service';


@Component({
  selector: 'app-pick-up-order',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pick-up-order.component.html',
  styleUrl: './pick-up-order.component.css'
})
export class PickUpOrderComponent implements OnInit {
  @Input() public isPickUp!: boolean;
  @Input() public order!: Order  
  @Input() public isReturn!: boolean
  @Output() isPickUpChanged = new EventEmitter<boolean>();
  @Output() orderUpdated = new EventEmitter<void>();

  isFinish:boolean=false;
  matrix: (NodeSummaryDto | null)[][] = [];
  track: TrackModel[] = [];
  books: Book[] = [];
  nodes: NodeSummaryDto[] = [];
  loading = false;
  noBooks = false;
  cnt1: number = 0
  i: number = 0;
  j: number = 0;
  currentStep: number = 0;
  currTrack: NodeSummaryDto[] = [];
  isRendered = false;
  srcNode: NodeSummaryDto | null = null;
  dstNode: NodeSummaryDto | null = null;
  trackNodes: NodeSummaryDto[] = []
  book!: Book
  node!: NodeSummaryDto



  constructor(private nodeService: NodeService,
    private router: Router,
    private orderService: OrderService,
    private bookService: BookService
  ) { }




  ngOnInit(): void {
    this.createMatrix(16, 8);
    this.nodeService.getAllNodes().subscribe({
      next: (nodeS) => {
        this.nodes = nodeS;
        console.log(this.order);    
        console.log(this.order.client?.fullName);          
        this.nodeService.getNodeByOrder(this.order).subscribe({
          next: (trackNode) => {
            this.track = trackNode;
            this.sortBooks();
            this.placeNodesInMatrix();
            this.loading = true;
          }, error: (error) => {
            console.log(error);
            this.loading = false;
          }
        })
      }, error: (error) => {
        console.log(error);

      }
    })
  }


  sortBooks(): void {
        let bookCnt = this.order.books?.length ? this.order.books.length : 0;
        for (let i = 1; i < this.track.length; i++) {
          let bookIdSource = this.track[i].book;
          for (let j = 0; j < bookCnt; j++) {
            let bookId: number = this.order.books![j].id;
            if (bookId == bookIdSource) {
              this.books.push(this.order.books![j]);
              break;
            }
          }
        }
        this.loading = true;
    this.printTrack();
  }

  paintTrack(): void {
    let cntC = 0;
    for (this.j = 0; this.j < this.nodes.length; this.j++) {
      for (this.i = 0; this.i < this.track.length; this.i++) {
        if (this.nodes[this.j].id == this.track[this.i].source) {
          this.trackNodes[cntC++] = this.nodes[this.j];
        }
      }
    }
    console.log(this.trackNodes);

  }


  getProcessedValue(cell: any): string {
    if (!cell || cell.numCol === undefined) return '';
    return cell.numCol < 0 ? (cell.numCol * -1).toString() : '';
  }

  
  goBack() {
    this.router.navigate(['/orderList']);
  }

  updateStatus() {
    if (!this.isReturn) {
      this.order.status = 3;
      this.orderService.updateOrder(this.order.id, this.order).subscribe({
        next: () => {
          this.isPickUp = false;
          this.isPickUpChanged.emit(this.isPickUp);
          this.orderUpdated.emit();
        },
        error: (error) => {
          console.log(error);
        }
      })
    }
    else {
      this.isPickUp = false;
      this.isPickUpChanged.emit(this.isPickUp);
      this.orderUpdated.emit();
    }
  }

  createMatrix(rows: number, cols: number): void {
    this.matrix = Array.from({ length: rows }, () => Array(cols).fill(null));

  }

  placeNodesInMatrix(): void {
    this.paintTrack();

    for (this.i = 0; this.i < this.matrix.length; this.i++) {
      this.matrix[this.i][0] = this.nodes[this.i];
    }
    for (this.i = 2; this.i < this.matrix.length; this.i++) {
      this.matrix[this.i][1] = this.nodes[this.matrix.length + this.i];
    }
    let index = 31;
    for (this.j = 2; this.j < this.matrix[0].length; this.j++) {
      for (this.i = 0; this.i < this.matrix.length; this.i++) {
        if (index < this.nodes.length) {
          this.matrix[this.i][this.j] = this.nodes[index];
          index++;
        } else {
          break;
        }
      }
    }

    let cnt = -1
    for (let k = 0; k < this.track.length; k++) {
      for (this.i = 0; this.i < this.matrix.length; this.i++) {
        for (this.j = 0; this.j < this.matrix[0].length; this.j++) {
          if (this.track[k].source == this.matrix[this.i][this.j]?.id) {
            this.matrix[this.i][this.j]!.numCol = cnt;
            console.log(cnt);
            cnt = cnt - 1;
          }
        }
      }
    }


    this.matrix[0][1] = this.nodes[127];
    this.matrix[1][1] = this.nodes[16];
  }

  getNodeClass(cell: any): string {
    if (!cell) return 'empty-cell';
    if (cell.numCol <0) {
      return 'red-bg';
    }
    if (cell.bookcase) {
      return 'brown-bg';
    }
    if (!cell.bookcase) {
      return 'yellow-bg';
    }
    return 'empty-cell';
  }

  printTrack(): void {
    if (this.currentStep >= this.track.length) {
      return;
    }

    let currentN = this.track[this.currentStep];
    this.srcNode = this.nodes.find(n => n.id === currentN.source) || null;
    this.dstNode = this.nodes.find(n => n.id === currentN.distenetion) || null;
    this.currTrack = [];

    currentN.restoration.forEach(id => {
      let node = this.nodes.find(n => n.id === id);
      if (node) this.currTrack.push(node);
    });
  }
  
}
