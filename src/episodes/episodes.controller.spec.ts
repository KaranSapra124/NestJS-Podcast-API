import { Test, TestingModule } from '@nestjs/testing';
import { EpisodesController } from './episodes.controller';
import { ConfigService } from 'src/config/config.service';
import { EpisodesService } from './episodes.service';

describe('EpisodesController', () => {
  let controller: EpisodesController;
  const mockEpisodesService = {
    findAll: async () => [{ id: "id" }],
    findFeaturedEpisodes: async () => [{ id: "featured_id" }],
    findEpisodeById: async (id: string) => ({ id }),
    create: async (input: any) => ({ id: "new_id", ...input }),
  }

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EpisodesController],
      imports: [ConfigService],
      providers: [{ provide: EpisodesService, useValue: mockEpisodesService }]
    }).compile();

    controller = module.get<EpisodesController>(EpisodesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findEpisodeById', () => {
    it('should return an episode by id', async () => {
      const episode = await controller.findEpisodeById("test_id");
      expect(episode).toEqual({ id: "test_id" });
    });
  });

});
