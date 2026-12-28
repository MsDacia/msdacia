import stylelint from 'stylelint'
import { describe, expect, it } from 'vitest'

const TEST_TIMEOUT = 30_000

/**
 * Without postcss-scss, postcss-html skips every `<style lang="scss">` block and reports no error.
 */
describe('stylelint', () => {
	it('checks the SCSS blocks of Vue files', async () => {
		const { results } = await stylelint.lint({
			code: '<style lang="scss">\n.example {\n\tcolor: red;\n\tbackground: blue;\n}\n</style>\n',
			codeFilename: 'src/Example.vue',
		})
		const rules = results[0].warnings.map(({ rule }) => rule)

		expect(rules).toEqual(['order/properties-alphabetical-order'])
	}, TEST_TIMEOUT)
})
