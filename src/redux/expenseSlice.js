import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { db } from '../firebase/firebaseConfig';
import {
    collection,
    addDoc,
    deleteDoc,
    doc,
    getDocs,
    query,
    where
} from 'firebase/firestore';

export const fetchExpenses = createAsyncThunk(
    'expenses/fetchExpenses',
    async (userId, thunkAPI) => {
        try {
            const q = query(collection(db, 'expenses'), where('userId', '==', userId));
            const querySnapshot = await getDocs(q);
            const expenses = [];
            querySnapshot.forEach((doc) => {
                expenses.push({ id: doc.id, ...doc.data() });
            });
            return expenses;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const addExpense = createAsyncThunk(
    'expenses/addExpense',
    async (expenseData, thunkAPI) => {
        try {
            const docRef = await addDoc(collection(db, 'expenses'), expenseData);
            return { id: docRef.id, ...expenseData };
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const deleteExpense = createAsyncThunk(
    'expenses/deleteExpense',
    async (expenseId, thunkAPI) => {
        try {
            await deleteDoc(doc(db, 'expenses', expenseId));
            return expenseId;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

const initialState = {
    items: [],
    loading: false,
    error: null,
};

const expenseSlice = createSlice({
    name: 'expenses',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // fetchExpenses
            .addCase(fetchExpenses.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchExpenses.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchExpenses.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // addExpense
            .addCase(addExpense.fulfilled, (state, action) => {
                state.items.push(action.payload);
            })
            // deleteExpense
            .addCase(deleteExpense.fulfilled, (state, action) => {
                state.items = state.items.filter((exp) => exp.id !== action.payload);
            });
    },
});

export default expenseSlice.reducer;
