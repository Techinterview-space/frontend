import {
  Component,
  EventEmitter,
  Input,
  Output,
  ChangeDetectionStrategy,
} from "@angular/core";

@Component({
  selector: "app-vote-buttons",
  templateUrl: "./vote-buttons.component.html",
  styleUrls: ["./vote-buttons.component.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class VoteButtonsComponent {
  hover: "up" | "down" | null = null;

  @Input()
  disabled: boolean = false;

  @Output()
  voteUp: EventEmitter<void> = new EventEmitter<void>();

  @Output()
  voteDown: EventEmitter<void> = new EventEmitter<void>();

  @Output()
  clickWhileDisabledForAnonymous: EventEmitter<void> = new EventEmitter<void>();

  private voted = false;

  get containerTitle(): string {
    if (this.voted) {
      return "Вы уже оценили отзыв";
    }

    if (this.disabled) {
      return "Вы должны быть авторизованным пользователем, чтобы оценивать отзывы";
    }

    return "";
  }

  onHover(icon: "up" | "down") {
    if (this.disabled) {
      return;
    }

    this.hover = icon;
  }

  onLeave() {
    if (this.disabled) {
      return;
    }

    this.hover = null;
  }

  voteUpClicked() {
    if (this.disabled) {
      if (this.voted) {
        return;
      }

      this.clickWhileDisabledForAnonymous.emit();
      return;
    }

    this.voteUp.emit();
    this.hover = "up";
    this.disabled = true;
    this.voted = true;
  }

  voteDownClicked() {
    if (this.disabled) {
      if (this.voted) {
        return;
      }

      this.clickWhileDisabledForAnonymous.emit();
      return;
    }

    this.voteDown.emit();
    this.hover = "down";
    this.disabled = true;
    this.voted = true;
  }
}
