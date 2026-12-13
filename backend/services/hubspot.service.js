const Hubspot =
  require('@hubspot/api-client');

const hubspotClient =
  new Hubspot.Client({

    accessToken:
      process.env.HUBSPOT_TOKEN

  });

exports.testConnection =
  async () => {

    const response =
      await hubspotClient
        .crm.contacts.basicApi
        .getPage(1);

    return response;

  };

exports.createContact =
  async (lead) => {

    const response =
      await hubspotClient
        .crm.contacts.basicApi
        .create({

          properties: {

            firstname:
              lead.name,

            email:
              lead.email,

            phone:
              lead.phone,

            company:
              lead.company

          }

        });

    return response;

  };