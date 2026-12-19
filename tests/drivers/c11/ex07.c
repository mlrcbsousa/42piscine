#include "../driver.h"

void	ft_advanced_sort_string_tab(char **tab, int (*cmp)(char *, char *));

static int	by_length(char *a, char *b)
{
	return ((int)strlen(a) - (int)strlen(b));
}

static int	reverse(char *a, char *b)
{
	return (strcmp(b, a));
}

static void	print(char **t)
{
	for (int i = 0; t[i]; i++)
		printf(i ? ", %s" : "%s", t[i]);
	printf("\n");
}

int	main(int argc, char **argv)
{
	INPUTS("pear", "Apple", "fig", "banana", "kiwi");
	char	**t = calloc(n_in + 1, sizeof(char *));

	memcpy(t, in, n_in * sizeof(char *));
	ft_advanced_sort_string_tab(t, (int (*)(char *, char *))strcmp);
	printf("strcmp:    ");
	print(t);
	ft_advanced_sort_string_tab(t, reverse);
	printf("reverse:   ");
	print(t);
	ft_advanced_sort_string_tab(t, by_length);
	printf("by length: ");
	print(t);
	free(t);
	return (0);
}
