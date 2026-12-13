const {
  analyzeLead
} = require('../services/gemini.service');

const Sop =
  require('../models/Sop');

const Lead =
  require('../models/Lead');

const {
  GoogleGenerativeAI
} = require('@google/generative-ai');

const genAI =
  new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
  );

const model =
  genAI.getGenerativeModel({
    model: 'gemini-3.6-flash'
  });

exports.processChat =
  async (req, res) => {

    try {

      const {
        message,
        existingLead
      } = req.body;

      const lowerMessage =
        message.toLowerCase();

      const sopKeywords = [

        'sop',
        'process',
        'procedure',
        'policy',
        'onboarding',
        'offboarding',
        'checklist',
        'employee',
        'client'

      ];

      const isSopQuestion =
        sopKeywords.some(
          keyword =>
            lowerMessage.includes(
              keyword
            )
        );

      if (isSopQuestion) {

        const sop =
          await Sop
            .findOne()
            .sort({
              createdAt: -1
            });

        if (!sop) {

          return res.status(404).json({

            success: false,

            type: 'sop',

            answer:
              'No SOP has been uploaded yet.'

          });

        }

        const prompt = `

You are CompanyGPT.

Answer ONLY using the SOP content below.

If the answer is not found,
respond:

"Information not found in the uploaded SOP."

SOP CONTENT:

${sop.extractedText}

QUESTION:

${message}

`;

        const result =
          await model.generateContent(
            prompt
          );

        const answer =
          result.response.text();

        return res.status(200).json({

          success: true,

          type: 'sop',

          answer

        });

      }

      const lead =
        await analyzeLead(
          message,
          existingLead
        );

      const missingFields = [];

      if (!lead.name)
        missingFields.push('Name');

      if (!lead.company)
        missingFields.push('Company');

      if (!lead.email)
        missingFields.push('Email');

      if (!lead.phone)
        missingFields.push('Phone');

      if (!lead.requirement)
        missingFields.push('Requirement');

      if (!lead.priority)
        missingFields.push('Priority');

      const isComplete =
        missingFields.length === 0;

      if (
        isComplete &&
        lead.email
      ) {

        const existingLeadRecord =
          await Lead.findOne({

            email:
              lead.email

          });

        if (
          !existingLeadRecord
        ) {

          await Lead.create({

            name:
              lead.name,

            company:
              lead.company,

            email:
              lead.email,

            phone:
              lead.phone,

            requirement:
              lead.requirement,

            priority:
              lead.priority

          });

        }

      }

      return res.status(200).json({

        success: true,

        type: 'lead',

        lead,

        missingFields,

        isComplete

      });

    /*} catch (error) {

      console.error(error);

      res.status(500).json({

        success: false,

        message:
          'Error processing request'

      });

    } */
      } catch (error) {
      console.error('🔥 CHAT BACKEND ERROR:', error);

      res.status(500).json({
           success: false,
      message: error.message
  });
}


  };

exports.generateChecklist =
  async (req, res) => {

    try {

      const {
        lead
      } = req.body;

      const checklist = [

        `Review requirements for ${lead.company}`,

        'Create HubSpot Contact',

        'Schedule Discovery Call',

        'Prepare Solution Proposal',

        'Send Follow-up Email',

        'Track Conversion Status',

        'Close Lead Or Convert'

      ];

      res.status(200).json({

        success: true,

        checklist

      });

    } catch (error) {

      console.error(error);

      res.status(500).json({

        success: false,

        message:
          'Checklist Generation Failed'

      });

    }

  };