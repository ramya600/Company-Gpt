const pdfParse = require('pdf-parse');

const Sop = require('../models/Sop');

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

exports.uploadSop =
  async (req, res) => {

    try {

      const {
        title,
        category,
        reviewDate
      } = req.body;

      const file =
        req.file;

      if (!file) {

        return res.status(400).json({
          success: false,
          message: 'No file uploaded'
        });

      }

      let extractedText = '';

      if (
        file.mimetype ===
        'application/pdf'
      ) {

        const data =
          await pdfParse(
            file.buffer
          );

        extractedText =
          data.text;

      } else {

        extractedText =
          file.buffer.toString();

      }

      const sop =
        await Sop.create({

          title,
          category,
          reviewDate,
          extractedText

        });

      res.status(201).json({

        success: true,
        message:
          'SOP Uploaded Successfully',
        sop

      });

    } catch (error) {

      console.error(error);

      res.status(500).json({

        success: false,
        message:
          'SOP Upload Failed'

      });

    }

  };

exports.askSopQuestion =
  async (req, res) => {

    try {

      const {
        question
      } = req.body;

      const sop =
        await Sop
          .findOne()
          .sort({
            createdAt: -1
          });

      if (!sop) {

        return res.status(404).json({

          success: false,
          message:
            'No SOP Found'

        });

      }

      const prompt = `

Answer ONLY using the SOP below.

SOP:

${sop.extractedText}

Question:

${question}

`;

      const result =
        await model.generateContent(
          prompt
        );

      const answer =
        result.response.text();

      res.status(200).json({

        success: true,
        answer

      });

    } catch (error) {

      console.error(error);

      res.status(500).json({

        success: false,
        message:
          'Failed To Answer SOP Question'

      });

    }

  };

exports.getAllSops =
  async (req, res) => {

    try {

      const sops =
        await Sop
          .find()
          .sort({
            createdAt: -1
          });

      res.status(200).json({

        success: true,
        sops

      });

    } catch (error) {

      console.error(error);

      res.status(500).json({

        success: false,
        message:
          'Failed To Fetch SOPs'

      });

    }

  };

exports.deleteSop =
  async (req, res) => {

    try {

      await Sop.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({

        success: true,
        message:
          'SOP Deleted Successfully'

      });

    } catch (error) {

      console.error(error);

      res.status(500).json({

        success: false,
        message:
          'Failed To Delete SOP'

      });

    }

  };