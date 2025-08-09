import {signal, Signal} from '@angular/core';

export class StoreItem<T> {
    private readonly _state = signal<T>(null as unknown as T);
    protected constructor(intialState:T){
        this._state.set(intialState);
    }
    protected setValue(newValue: T){
        this._state.set(newValue);
    }
    protected get value(): T{
        return this._state();
    }
    protected get state(): Signal<T>{
        return this._state.asReadonly();
    }
}
