import {Entity, model, property, belongsTo, hasMany} from '@loopback/repository';
import {Customer} from './customer.model';
import {Service} from './service.model';
import {SuscriptionService} from './suscription-service.model';

@model()
export class Suscription extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'date',
    required: true,
  })
  startDate: string;

  @property({
    type: 'date',
    required: true,
  })
  endDate: string;

  @property({
    type: 'date',
    required: true,
  })
  billingDate: string;

  @property({
    type: 'string',
    required: true,
  })
  identifierCode: string;

  @property({
    type: 'number',
    required: true,
  })
  price: number;

  @belongsTo(() => Customer)
  customerId: number;

  @hasMany(() => Service, {through: {model: () => SuscriptionService}})
  services: Service[];

  constructor(data?: Partial<Suscription>) {
    super(data);
  }
}

export interface SuscriptionRelations {
  // describe navigational properties here
}

export type SuscriptionWithRelations = Suscription & SuscriptionRelations;
