import {
  ComponentRef,
  ElementRef,
  EmbeddedViewRef,
  Injector,
  TemplateRef,
  ViewContainerRef,
  ViewRef,
} from "@angular/core";

export class ViewContainerRefStub extends ViewContainerRef {
  createComponent<C>(): ComponentRef<C> {
    return null as unknown as ComponentRef<C>;
  }

  element: ElementRef<any> | any;
  injector: Injector | any;
  parentInjector: Injector | any;
  length = 0;

  clear(): void {}

  get(_index: number): ViewRef | any {
    return null;
  }

  createEmbeddedView<C>(
    _templateRef: TemplateRef<C>,
    _context?: C,
  ): EmbeddedViewRef<C> {
    return null as unknown as EmbeddedViewRef<C>;
  }

  insert(_viewRef: ViewRef, _index?: number): ViewRef | any {
    return null;
  }

  move(_viewRef: ViewRef, _currentIndex: number): ViewRef | any {
    return null;
  }

  indexOf(_viewRef: ViewRef): number {
    return -1;
  }

  remove(_index?: number): void {}

  detach(_index?: number): ViewRef | any {
    return null;
  }
}
