import {
  Count,
  CountSchema,
  Filter,
  repository,
  Where,
} from '@loopback/repository';
import {
  del,
  get,
  getModelSchemaRef,
  getWhereSchemaFor,
  param,
  patch,
  post,
  requestBody,
} from '@loopback/rest';
import {
  Customer,
  Suscription,
} from '../models';
import {CustomerRepository} from '../repositories';

export class CustomerSuscriptionController {
  constructor(
    @repository(CustomerRepository) protected customerRepository: CustomerRepository,
  ) { }

  @get('/customers/{id}/suscriptions', {
    responses: {
      '200': {
        description: 'Array of Customer has many Suscription',
        content: {
          'application/json': {
            schema: {type: 'array', items: getModelSchemaRef(Suscription)},
          },
        },
      },
    },
  })
  async find(
    @param.path.number('id') id: number,
    @param.query.object('filter') filter?: Filter<Suscription>,
  ): Promise<Suscription[]> {
    return this.customerRepository.suscriptions(id).find(filter);
  }

  @post('/customers/{id}/suscriptions', {
    responses: {
      '200': {
        description: 'Customer model instance',
        content: {'application/json': {schema: getModelSchemaRef(Suscription)}},
      },
    },
  })
  async create(
    @param.path.number('id') id: typeof Customer.prototype.id,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Suscription, {
            title: 'NewSuscriptionInCustomer',
            exclude: ['id'],
            optional: ['customerId']
          }),
        },
      },
    }) suscription: Omit<Suscription, 'id'>,
  ): Promise<Suscription> {
    return this.customerRepository.suscriptions(id).create(suscription);
  }

  @patch('/customers/{id}/suscriptions', {
    responses: {
      '200': {
        description: 'Customer.Suscription PATCH success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async patch(
    @param.path.number('id') id: number,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Suscription, {partial: true}),
        },
      },
    })
    suscription: Partial<Suscription>,
    @param.query.object('where', getWhereSchemaFor(Suscription)) where?: Where<Suscription>,
  ): Promise<Count> {
    return this.customerRepository.suscriptions(id).patch(suscription, where);
  }

  @del('/customers/{id}/suscriptions', {
    responses: {
      '200': {
        description: 'Customer.Suscription DELETE success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async delete(
    @param.path.number('id') id: number,
    @param.query.object('where', getWhereSchemaFor(Suscription)) where?: Where<Suscription>,
  ): Promise<Count> {
    return this.customerRepository.suscriptions(id).delete(where);
  }
}
