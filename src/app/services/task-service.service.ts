import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskServiceService {
  
  private tasks:any = []
  private tasksTotal:number = this.tasks.length
  private taskId = 0

  getTasks() {
    return this.tasks
  }

  addTask(taskName: string) {
    this.tasks.push({'taskName': taskName, 'taskId': this.taskId, 'taskCompleted': false})
    this.taskId += 1
    this.tasksTotal = this.tasks.length
  }

  getTasksTotal() {
    return this.tasksTotal   
  }


  getCompletedTasksCount() {
    return this.tasks.filter((t: any) => t.taskCompleted).length
  }

  getRemainingTasksCount() {
    return this.tasks.filter((t: any) => !t.taskCompleted).length
  }

  deleteTask(taskId: number) {
    this.tasks = this.tasks.filter((t: any) => t.taskId !== taskId)
    this.tasksTotal = this.tasks.length
  }

}
