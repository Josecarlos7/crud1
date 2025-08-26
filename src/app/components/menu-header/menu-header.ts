import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../dto/User';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  selector: 'app-menu-header',
  imports: [],
  standalone: true,
  templateUrl: './menu-header.html',
  styleUrl: './menu-header.css'
})
export class MenuHeader {
  constructor(private userService: UserService) { }

  users: User[] = [];
  countUsers: number = 0;
  private subscription: Subscription = new Subscription();

  private userCountSource = new BehaviorSubject<number>(0);
  userCount$ = this.userCountSource.asObservable();

  ngOnInit() {
    console.log('[components.menu-header].[subscribeToUserCount].[INGRESO A NGONINIT]');
    this.subscribeToUserCount();
  }

  subscribeToUserCount() {
    this.subscription = this.userService.userCount$.subscribe(
      (count) => {
        this.countUsers = count;
        console.log('[components.menu-header].[subscribeToUserCount].[count] ==>> ', count);
      }
    );
  }

}
