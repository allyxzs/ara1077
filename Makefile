.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1077 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1077 demo

grafico:
	./bin/ara1077 grafico assets/grafico.svg

serve:
	./bin/ara1077 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1077 grafico /tmp/ara1077-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1077-grafico-check.svg
	./bin/ara1077 demo > /dev/null
	./bin/ara1077 atlas exemplo/pontes.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
