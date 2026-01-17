import { Injectable } from '@nestjs/common';
import { Episode } from './entity/episode.entity';
import { CreateEpisodeDTO } from './dto/create-episode.dto';

@Injectable()
export class EpisodesService {
    private episodes: Episode[] = []

    async findAll(sort: 'asc' | 'desc' = 'asc') {
        const sortAsc = (a: Episode, b: Episode) => a.name.localeCompare(b.name);
        const sortDesc = (a: Episode, b: Episode) => b.name.localeCompare(a.name);
        return this.episodes.sort(sort === 'asc' ? sortAsc : sortDesc);
    }
    async findFeatured() {
        return this.episodes.filter(episode => episode.featuredIn);
    }
    async findById(id: string) {
        return this.episodes.find(episode => episode.id === id);
    }
    async create(input: CreateEpisodeDTO) {
        const newEpisode: Episode = {
            id: (this.episodes.length + 1).toString(),
            ...input
        };
        this.episodes.push(newEpisode);
        return newEpisode;
    }
}
