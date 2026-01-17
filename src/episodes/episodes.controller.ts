import { Body, Controller, DefaultValuePipe, Get, HttpException, HttpStatus, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { EpisodesService } from './episodes.service';
import { CreateEpisodeDTO } from './dto/create-episode.dto';
import { ConfigService } from 'src/config/config.service';

@Controller('episodes')
export class EpisodesController {
    constructor(private episodeService: EpisodesService,
        private configService: ConfigService
    ) {
    }
    @Get()
    getAllEpisodes(@Query() sort: 'asc' | 'desc' = 'desc',
        @Query('limit', new DefaultValuePipe(100), ParseIntPipe) limit: number
) {
        return this.episodeService.findAll(sort)
    }

    @Get("featured")
    getFeaturedEpisodes() {
        return this.episodeService.findFeatured()
    }
    @Get(":id")
    async findEpisodeById(@Param() id: string) {
        if (!id) {
            throw new HttpException('ID parameter is required', HttpStatus.NOT_FOUND);
        }
        const episode = await this.episodeService.findById(id);
        if (!episode) {
            throw new HttpException('Episode not found', HttpStatus.NOT_FOUND);
        }
        return episode;
    }
    @Post("create")
    createEpisode(@Body() input: CreateEpisodeDTO) {
        return this.episodeService.create(input)
    }
}
