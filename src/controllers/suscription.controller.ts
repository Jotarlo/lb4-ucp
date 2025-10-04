import {
  Count,
  CountSchema,
  Filter,
  FilterExcludingWhere,
  repository,
  Where,
} from '@loopback/repository';
import {
  post,
  param,
  get,
  getModelSchemaRef,
  patch,
  put,
  del,
  requestBody,
  response,
} from '@loopback/rest';
import {Suscription} from '../models';
import {SuscriptionRepository} from '../repositories';

export class SuscriptionController {
  constructor(
    @repository(SuscriptionRepository)
    public suscriptionRepository : SuscriptionRepository,
  ) {}

  @post('/suscriptions')
  @response(200, {
    description: 'Suscription model instance',
    content: {'application/json': {schema: getModelSchemaRef(Suscription)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Suscription, {
            title: 'NewSuscription',
            exclude: ['id'],
          }),
        },
      },
    })
    suscription: Omit<Suscription, 'id'>,
  ): Promise<Suscription> {
    return this.suscriptionRepository.create(suscription);
  }

  @get('/suscriptions/count')
  @response(200, {
    description: 'Suscription model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(Suscription) where?: Where<Suscription>,
  ): Promise<Count> {
    return this.suscriptionRepository.count(where);
  }

  @get('/suscriptions')
  @response(200, {
    description: 'Array of Suscription model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Suscription, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Suscription) filter?: Filter<Suscription>,
  ): Promise<Suscription[]> {
    return this.suscriptionRepository.find(filter);
  }

  @patch('/suscriptions')
  @response(200, {
    description: 'Suscription PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Suscription, {partial: true}),
        },
      },
    })
    suscription: Suscription,
    @param.where(Suscription) where?: Where<Suscription>,
  ): Promise<Count> {
    return this.suscriptionRepository.updateAll(suscription, where);
  }

  @get('/suscriptions/{id}')
  @response(200, {
    description: 'Suscription model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Suscription, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.number('id') id: number,
    @param.filter(Suscription, {exclude: 'where'}) filter?: FilterExcludingWhere<Suscription>
  ): Promise<Suscription> {
    return this.suscriptionRepository.findById(id, filter);
  }

  @patch('/suscriptions/{id}')
  @response(204, {
    description: 'Suscription PATCH success',
  })
  async updateById(
    @param.path.number('id') id: number,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Suscription, {partial: true}),
        },
      },
    })
    suscription: Suscription,
  ): Promise<void> {
    await this.suscriptionRepository.updateById(id, suscription);
  }

  @put('/suscriptions/{id}')
  @response(204, {
    description: 'Suscription PUT success',
  })
  async replaceById(
    @param.path.number('id') id: number,
    @requestBody() suscription: Suscription,
  ): Promise<void> {
    await this.suscriptionRepository.replaceById(id, suscription);
  }

  @del('/suscriptions/{id}')
  @response(204, {
    description: 'Suscription DELETE success',
  })
  async deleteById(@param.path.number('id') id: number): Promise<void> {
    await this.suscriptionRepository.deleteById(id);
  }
}
