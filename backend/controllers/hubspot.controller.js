const {
  createContact
} = require(
  '../services/hubspot.service'
);

exports.createHubspotContact =
  async (req, res) => {

    try {

      const { lead } =
        req.body;

      const contact =
        await createContact(
          lead
        );

      res.status(200).json({

        success: true,

        contactId:
          contact.id

      });

    } catch (error) {

      console.error(error);

      res.status(500).json({

        success: false,

        message:
          'HubSpot Contact Creation Failed'

      });

    }

  };