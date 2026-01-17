import { Body, Controller, Get, Post, Query } from '@nestjs/common';

@Controller('episodes')
export class EpisodesController {
    @Get()
    getAllEpisodes(@Query() sort: 'asc' | 'desc' = 'desc') {
        return 'This action returns all episodes';
    }

    @Get("featured")
    getFeaturedEpisodes() {
        return 'This action returns featured episodes';
    }
    @Get(":id")
    findEpisodeById() {
        return 'This action returns an episode by id';
    }
    @Post("create")
    createEpisode(@Body() input: any) {
        return {message:'This action creates a new episode',input};
    }
}
