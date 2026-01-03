const TeamModel = require('../models/team.model');

class TeamController {
  // Get all teams
  static async getAll(req, res) {
    try {
      const teams = await TeamModel.getAll();
      
      res.status(200).json({
        success: true,
        count: teams.length,
        data: teams
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Get team by ID
  static async getById(req, res) {
    try {
      const { id } = req.body;
      
      if (!id) {
        return res.status(400).json({
          success: false,
          message: 'Team ID is required'
        });
      }

      const team = await TeamModel.getById(id);
      
      if (!team) {
        return res.status(404).json({
          success: false,
          message: 'Team not found'
        });
      }

      res.status(200).json({
        success: true,
        data: team
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // Create new team
  static async create(req, res) {
    try {
      const {
        team_name,
        leader,
        member2,
        member3,
        member4,
        college_name
      } = req.body;

      if (!team_name || !leader || !leader.name || !college_name) {
        return res.status(400).json({
          success: false,
          message: 'Team name, leader name, and college name are required'
        });
      }

      const team = await TeamModel.create({
        team_name,
        leader,
        member2,
        member3,
        member4,
        college_name
      });

      res.status(201).json({
        success: true,
        message: 'Team created successfully',
        data: team
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // Update team by ID
  static async update(req, res) {
    try {
      const {
        id,
        team_name,
        leader,
        member2,
        member3,
        member4,
        college_name
      } = req.body;

      if (!id) {
        return res.status(400).json({
          success: false,
          message: 'Team ID is required'
        });
      }

      const updateData = {};
      if (team_name !== undefined) updateData.team_name = team_name;
      if (leader !== undefined) updateData.leader = leader;
      if (member2 !== undefined) updateData.member2 = member2;
      if (member3 !== undefined) updateData.member3 = member3;
      if (member4 !== undefined) updateData.member4 = member4;
      if (college_name !== undefined) updateData.college_name = college_name;

      const team = await TeamModel.update(id, updateData);

      res.status(200).json({
        success: true,
        message: 'Team updated successfully',
        data: team
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // Delete team by ID
  static async delete(req, res) {
    try {
      const { id } = req.body;

      if (!id) {
        return res.status(400).json({
          success: false,
          message: 'Team ID is required'
        });
      }

      const deleted = await TeamModel.delete(id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Team not found'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Team deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Delete all teams
  static async deleteAll(req, res) {
    try {
      const count = await TeamModel.deleteAll();

      res.status(200).json({
        success: true,
        message: `Deleted ${count} teams`
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = TeamController;
