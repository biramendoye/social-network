package validator

import "testing"

func TestNew(t *testing.T) {
	v := New()

	if v == nil {
		t.Error("validator.New() should return a new Validator instance")
	}
}

func TestAddError(t *testing.T) {
	v := New()

	v.AddError("test", "test error")
	if _, exists := v.Errors["test"]; !exists {
		t.Error("validator.AddError() should add an error to the Errors map")
	}

	v.AddError("test", "another error")
	if count := len(v.Errors); count != 1 {
		t.Errorf("validator.AddError() should not overwrite existing errors, expected 1 error, got %d", count)
	}
}
func TestCheck(t *testing.T) {
	v := New()

	v.Check(false, "test", "test error")
	if _, exists := v.Errors["test"]; !exists {
		t.Errorf("validator.Check() should add an error to the Errors map when the condition is false")
	}

	v.Check(true, "test", "test error")
	if count := len(v.Errors); count != 1 {
		t.Errorf("validator.Check() should not add an error to the Errors map when the condition is true, got %d errors", count)
	}
}

func TestValid(t *testing.T) {
	v := New()

	if !v.Valid() {
		t.Errorf("Valid() should return true for a new Validator instance")
	}

	v.AddError("test", "test error")
	if v.Valid() {
		t.Errorf("Valid() should return false after adding an error")
	}
}
