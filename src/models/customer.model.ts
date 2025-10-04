import {Entity, model, property, hasMany} from '@loopback/repository';
import {Suscription} from './suscription.model';

@model()
export class Customer extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'string',
    required: true,
  })
  name: string;

  @property({
    type: 'string',
    required: true,
  })
  lastname: string;

  @property({
    type: 'string',
    required: true,
  })
  document: string;

  @property({
    type: 'string',
    required: true,
  })
  phone: string;

  @property({
    type: 'string',
  })
  email?: string;

  @property({
    type: 'date',
  })
  birthdate?: Date;

  @property({
    type: 'string',
    required: true,
  })
  address: string;

  @hasMany(() => Suscription)
  suscriptions: Suscription[];

  constructor(data?: Partial<Customer>) {
    super(data);
  }
}

export interface CustomerRelations {
  // describe navigational properties here
}

export type CustomerWithRelations = Customer & CustomerRelations;
