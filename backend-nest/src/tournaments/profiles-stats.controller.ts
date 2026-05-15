import { Controller, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import { LeaderboardsService } from './leaderboards.service';
import { RostersService } from './rosters.service';

@Controller('profiles-stats')
export class ProfilesStatsController {
  constructor(
    private readonly leaderboards: LeaderboardsService,
    private readonly rosters: RostersService,
  ) {}

  @Get('players/:playerId')
  getPlayerStats(@Param('playerId', ParseUUIDPipe) playerId: string) {
    return this.leaderboards.findGlobalStatsByPlayer(playerId);
  }

  @Get('players/:playerId/latest-team')
  getPlayerLatestTeam(@Param('playerId', ParseUUIDPipe) playerId: string) {
    return this.rosters.findLatestTeamByPlayer(playerId);
  }

  @Get('teams/:teamId/latest-roster')
  getTeamLatestRoster(@Param('teamId', ParseUUIDPipe) teamId: string) {
    return this.rosters.findLatestRosterByTeam(teamId);
  }
}
