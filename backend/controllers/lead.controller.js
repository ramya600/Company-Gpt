const Lead =
  require('../models/Lead');

exports.getLeads =
  async (req, res) => {

    try {

      const leads =
        await Lead.find()
          .sort({
            createdAt: -1
          });

      res.status(200).json({

        success: true,

        leads

      });

    } catch (error) {

      console.error(error);

      res.status(500).json({

        success: false,

        message:
          'Failed to fetch leads'

      });

    }

  };

exports.deleteLead =
  async (req, res) => {

    try {

      await Lead.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({

        success: true,

        message:
          'Lead deleted'

      });

    } catch (error) {

      console.error(error);

      res.status(500).json({

        success: false,

        message:
          'Failed to delete lead'

      });

    }

  };