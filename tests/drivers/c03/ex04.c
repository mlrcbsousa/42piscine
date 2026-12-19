#include "../driver.h"

char	*ft_strstr(char *str, char *to_find);

/* pairs: haystack needle */
int	main(int argc, char **argv)
{
	INPUTS("Hello world", "world", "Hello world", "o", "aaab", "aab", "abc", "", "", "", "abc", "abcd", "abc", "x");
	for (int i = 0; i + 1 < n_in; i += 2)
	{
		char	*got = ft_strstr(in[i], in[i + 1]);
		char	*want = strstr(in[i], in[i + 1]);

		show(in[i]);
		printf(", ");
		show(in[i + 1]);
		if (got)
			printf(" -> at %td: ", got - in[i]);
		else
			printf(" -> ");
		show(got);
		printf(" (%s)\n", verdict(got == want));
	}
	return (0);
}
