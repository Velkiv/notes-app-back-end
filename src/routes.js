import express from 'express';
import { createNote, editNotebyId, getNotes, getNotebyId, deleteNotebyId } from './controller.js';

const router = express.Router();

router.post('/notes', createNote);
router.get('/notes', getNotes);
router.get('/notes/:id', getNotebyId);
router.put('/notes/:id', editNotebyId);
router.delete('/notes/:id', deleteNotebyId);

export default router;