export class CounterService {
  private activeToInactiveCount = 0;
  private inactiveToActiveCount = 0;

  getActiveToInactiveCount() {
    return this.activeToInactiveCount;
  }

  getInactiveToActiveCount() {
    return this.inactiveToActiveCount;
  }

  incrementActiveToInactive() {
    this.activeToInactiveCount++;
  }

  incrementInactiveToActive() {
    this.inactiveToActiveCount++;
  }
}
